// Cuentas nuevas con email: Supabase manda los códigos. Las viejas, con usuario, se recuperan con un código que se muestra una vez.
// "alta", "crear" y "recuperar" son públicas; el resto exige la sesión de esa cuenta, que se verifica acá abajo.
import { createClient } from 'npm:@supabase/supabase-js@2';

const URL_ = Deno.env.get('SUPABASE_URL')!;
const nuevo = (k: string) => createClient(URL_, k, { auth: { persistSession: false, autoRefreshToken: false } });
const admin = nuevo(Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const cors = {
  'Access-Control-Allow-Origin': 'https://viejus.github.io',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Vary': 'Origin',
};
const res = (d: unknown, status = 200) =>
  new Response(JSON.stringify(d), { status, headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const correo = (u: string) => `${u}@cuentas.viejus.github.io`;
const usuarioOk = (u: string) => /^[a-z0-9][a-z0-9._-]{1,18}[a-z0-9]$/.test(u) && !/[._-]{2}/.test(u);
const emailOk = (e: string) => e.length <= 100 && /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(e) && !e.endsWith('@cuentas.viejus.github.io');
const claveOk = (c: string) => c.length >= 8 && new TextEncoder().encode(c).length <= 72;

// 16 caracteres sin los que se confunden (0, O, 1, I): 80 bits al azar
const LETRAS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const codigoNuevo = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => LETRAS[b % 32]).join('');
const limpia = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '');
const huella = async (c: string) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(c)))].map((b) => b.toString(16).padStart(2, '0')).join('');
async function ponCodigo(id: string) {
  const c = codigoNuevo();
  const { error } = await admin.from('recuperacion').upsert({ user_id: id, huella: await huella(c), creado: new Date().toISOString() });
  if (error) throw error;
  return c.match(/.{4}/g)!.join('-');
}
async function sesion(req: Request) {
  const t = (req.headers.get('authorization') ?? '').replace(/^Bearer /, '');
  if (!t) return null;
  const { data, error } = await admin.auth.getUser(t);
  if (error || !data.user) return null;
  let sid: string | null = null;
  try { sid = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).session_id ?? null; } catch { /* sin dato */ }
  return { id: data.user.id, email: data.user.email!, sid };
}
// confirma la contraseña actual antes de un cambio delicado
async function confirma(email: string, clave: string) {
  const c = nuevo(Deno.env.get('SUPABASE_ANON_KEY')!);
  const { data, error } = await c.auth.signInWithPassword({ email, password: clave });
  if (error) {
    if (error.status === 429) return 'muchas';
    return 'actual';
  }
  await admin.auth.admin.signOut(data.session!.access_token, 'local');
  return '';
}
const cambia = async (id: string, clave: string) => {
  const { error } = await admin.auth.admin.updateUserById(id, { password: clave });
  if (error?.code === 'weak_password') return false;
  if (error && error.code !== 'same_password') throw error;
  return true;
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return res({ servicio: 'cuenta', version: 3 });
  try {
    const c = await req.json();
    const u = String(c.usuario ?? ''), clave = String(c.clave ?? '');

    if (c.accion === 'crear') {
      if (!usuarioOk(u)) return res({ error: 'usuario' }, 400);
      if (!claveOk(clave)) return res({ error: 'clave' }, 400);
      const { data: hay, error: e0 } = await admin.rpc('alta_permitida');
      if (e0) throw e0;
      if (!hay) return res({ error: 'tope' }, 429);
      const { data, error } = await admin.auth.admin.createUser({
        email: correo(u), password: clave, email_confirm: true, user_metadata: { usuario: u },
      });
      if (error) {
        if (error.code === 'email_exists' || error.code === 'user_already_exists') return res({ error: 'existe' }, 409);
        if (error.code === 'weak_password') return res({ error: 'debil' }, 400);
        throw error;
      }
      try {
        return res({ ok: true, codigo: await ponCodigo(data.user.id) });
      } catch (e) {
        console.error('sin código', (e as Error)?.message);
        return res({ ok: true });
      }
    }

    // cuenta con email: se crea sin confirmar y sin contraseña que alguien conozca. La persona la elige
    // recién después de escribir el código que le llega. Responde igual si el email ya existía.
    if (c.accion === 'alta') {
      const email = String(c.email ?? '').trim().toLowerCase();
      if (!emailOk(email)) return res({ error: 'email' }, 400);
      const { data: hay, error: e0 } = await admin.rpc('alta_permitida');
      if (e0) throw e0;
      if (!hay) return res({ error: 'tope' }, 429);
      const { error } = await admin.auth.admin.createUser({ email, password: codigoNuevo() + codigoNuevo(), email_confirm: false });
      if (error && error.code !== 'email_exists' && error.code !== 'user_already_exists') throw error;
      return res({ ok: true });
    }

    if (c.accion === 'recuperar') {
      const cod = limpia(String(c.codigo ?? ''));
      if (!claveOk(clave)) return res({ error: 'clave' }, 400);
      if (!usuarioOk(u) || cod.length !== 16) return res({ error: 'codigo' }, 400);
      const { data: id, error: e1 } = await admin.rpc('cuenta_de', { correo: correo(u) });
      if (e1) throw e1;
      const { data: fila, error: e2 } = await admin.from('recuperacion').select('huella')
        .eq('user_id', id ?? '00000000-0000-0000-0000-000000000000').maybeSingle();
      if (e2) throw e2;
      if (!id || !fila || fila.huella !== await huella(cod)) return res({ error: 'codigo' }, 400);
      if (!await cambia(id, clave)) return res({ error: 'debil' }, 400);
      const { error: e3 } = await admin.rpc('cerrar_sesiones', { quien: id });
      if (e3) throw e3;
      return res({ ok: true, codigo: await ponCodigo(id) });
    }

    const s = await sesion(req);
    if (!s) return res({ error: 'sesion' }, 401);

    if (c.accion === 'cambiar') {
      if (!claveOk(clave)) return res({ error: 'clave' }, 400);
      const mal = await confirma(s.email, String(c.actual ?? ''));
      if (mal) return res({ error: mal }, mal === 'muchas' ? 429 : 400);
      if (!await cambia(s.id, clave)) return res({ error: 'debil' }, 400);
      const { error } = await admin.rpc('cerrar_sesiones', { quien: s.id, menos: s.sid });
      if (error) throw error;
      return res({ ok: true });
    }
    if (c.accion === 'codigo') {
      const mal = await confirma(s.email, String(c.actual ?? ''));
      if (mal) return res({ error: mal }, mal === 'muchas' ? 429 : 400);
      return res({ ok: true, codigo: await ponCodigo(s.id) });
    }
    if (c.accion === 'borrar') {
      if (c.actual !== undefined) {
        const mal = await confirma(s.email, String(c.actual));
        if (mal) return res({ error: mal }, mal === 'muchas' ? 429 : 400);
      }
      for (let i = 0; i < 20; i++) {
        const { data: f, error: e1 } = await admin.storage.from('fotos').list(s.id, { limit: 100 });
        if (e1) throw e1;
        if (!f.length) break;
        const { error: e2 } = await admin.storage.from('fotos').remove(f.map((x) => `${s.id}/${x.name}`));
        if (e2) throw e2;
      }
      const { error: e3 } = await admin.auth.admin.deleteUser(s.id);
      if (e3) throw e3;
      return res({ ok: true });
    }
    return res({ error: 'accion' }, 400);
  } catch (e) {
    console.error((e as Error)?.message ?? e);
    return res({ error: 'servidor' }, 500);
  }
});
