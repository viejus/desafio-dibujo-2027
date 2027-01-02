# Desafío de dibujo 2027

App web (PWA) para hacer un dibujo por día durante 2027. Doce cuadernos, uno por mes; cada página trae siete ideas, iguales para todos. **La usa gente de verdad desde el 1/1/2027.** No enseña a dibujar: da la consigna y registra lo hecho.

- Online: https://viejus.github.io/desafio-dibujo-2027/ (GitHub Pages, rama `main`, raíz)
- Servidor: Supabase, proyecto `ifjkbcqrzaggpnrblbat` (San Pablo, plan gratis)
- Todo el producto está en español rioplatense. Respondé también en español rioplatense, corto y directo.

Lo que falta está en `docs/pendientes.md`. Lo que ya se probó y se descartó, en `docs/decisiones.md`: leelo antes de proponer interfaz.

## Comandos

```bash
python3 -m http.server 8000                # abrir http://localhost:8000
pip install -r tests/requirements.txt && playwright install chromium
python3 -m pytest tests -q                 # 2 minutos; CHROME=/ruta usa un Chrome instalado
```

Las pruebas usan un Supabase falso (`tests/supabase_falso.py`). Desde `localhost`, crear una cuenta contra el servidor real falla por CORS: es a propósito.

**Push a `main` publica.** Corré las pruebas antes. Tarda uno o dos minutos en verse.

## Archivos

- `index.html`: el HTML. `estilos.css`: los estilos. Sin compilación ni dependencias.
- `js/`: módulos ES. `main.js` (arranque), `base`, `ideas`, `estado`, `cuaderno`, `tapas`, `racha`, `visor`, `foto`, `tablero`, `lamina`, `galeria`, `copia`, `ajustes`, `pila`, `logros`, `inicio`, `timer`, `cuenta`, `rutas`.
- `sw.js`: uso sin conexión. La página, los estilos y `js/` van juntos, primero a la red (lista `CODIGO`: **un módulo nuevo se agrega ahí**). Lo demás sale de la caché: si cambiás una fuente o un ícono, subí el número de `V`.
- `supabase/migrations/`, `supabase/functions/cuenta/`: copia de lo que está en producción.
- `supabase/functions/revisar/`: «Revisar con IA» (solo con cuenta y a pedido; manda la foto a Anthropic, 5 por día por cuenta). Necesita el secreto `ANTHROPIC_API_KEY`.
- `recordatorios/*.ics`: avisos para el calendario de Apple, uno por media hora.

## Cómo está armado el código

- Los módulos se importan en círculo. Por eso al cargar solo declaran; lo que hace algo (escuchar, dibujar) va en `inicia()`, que `main.js` llama **en un orden que importa**.
- Un import no se puede reasignar: lo que cambia más de un módulo vive en `G` (`base.js`): `col`, `assets`, `mem`, `ready`, `eraDos`, `rMemo`.

- `$('id')` es `getElementById`. `ic('nombre')` arma un ícono Lucide desde los `<symbol id="i-…">` del principio.
- Estado: `D[k]` es el mes `k` (0 a 11): `{done:{p:{at,photo?,ay?}}, pick:{p:categoría}, swap, custom, board}`. `st.k` y `st.p` dicen dónde está parado: `p=-1` es la tapa, `p===DIAS(k)` es el resumen del mes.
- Todo cambio pasa por `save(k, fn)`: guarda en IndexedDB, redibuja con `draw()` y avisa a la sincronización. No escribas en `D` por fuera.
- `html.app` distingue el cuaderno del inicio. `dos()` es verdadero desde 900 px: cuaderno abierto, dos hojas.
- `futuro(k,p)`: una página se abre el día que le toca (según la fecha del dispositivo). Antes no muestra ideas, no deja subir ni tiene timer; lo ya hecho se ve siempre. Todo lo que muestre o guarde algo de un día tiene que consultarlo. Las pruebas corren con la fecha fija en el 31/1/2027.
- `racha()`: un comodín cada 7 días dibujados, hasta 2, y se gasta solo.
- `RUTA`: las direcciones (`#/enero/12`, `#/entrar`). El historial se escribe solo desde ahí, a partir del estado: `draw()`, `volverInicio()`, `muestra()` y `cierra()` le avisan. Pasar páginas reemplaza la entrada; antes de ir a un día, mes o pantalla se llama `RUTA.elige()` para que agregue una. Cada diálogo abierto suma una entrada y «atrás» lo cierra: un `<dialog>` nuevo entra solo, pero si necesita algo al cerrarse tiene que escuchar `cancel`.
- `NU`: cuenta y sincronización. La pila del inicio tiene su propia física, sin librerías.
- El inicio termina en los doce cuadernos. Recordatorio, copia, instalar, invitar, comentarios y «cómo funciona» están en «Más» (`#mm`); cada fila abre su `dialog.hja` encima. Algo nuevo de ese tipo va ahí, no al inicio.
- `quieto()` respeta `prefers-reduced-motion`. Toda animación nueva tiene que hacerlo.

## Sincronización

Una fila por página en `public.paginas`: `clave` es `mes*31+día`, o `b0` a `b11` para el tablero; `v` es `{i,a,y,f}` (idea, fecha, ayer, foto) o `{t}`. Gana la edición más nueva (`act`), también en el servidor (`guardar()`). Al entrar por primera vez en un dispositivo se suman los dos lados: hecho le gana a no hecho, y con foto a sin foto. Las fotos van al bucket privado `fotos/<user_id>/<id>.jpg`.

## No romper

1. **Los datos que ya tiene la gente.** No cambies el nombre de la base `doce-cuadernos`, su formato ni las claves `doce-*` de `localStorage` sin migrar lo existente. No hay copia de lo que está solo en un teléfono.
2. **Los números de categoría** (`TOP`) y **el orden de las ideas**: están guardados en cada página elegida. El orden en pantalla se cambia con `ORDEN`.
3. **Las ideas de cada día** son iguales para todos. Una vez que pasó la fecha, no se tocan.
4. **La app sin cuenta** tiene que seguir funcionando completa, sin conexión y sin mandar nada.
5. **La dirección pública**: la app instalada guarda sus datos por dominio. Mudarla sin aviso hace perder el progreso de quien no tiene cuenta.

## Seguridad

- En el repo solo van la URL y la clave `sb_publishable_…`, públicas por diseño. Nunca la `service_role`, una `sb_secret_…` ni la contraseña de la base.
- Toda tabla nueva lleva RLS y se prueba con dos usuarios. Después de cada migración, corré los advisors.
- Cambios en la base: migración nueva en `supabase/migrations/`, nunca editar una aplicada. Nada que borre datos sin que lo pida una persona.
- Las cuentas nuevas son con email: Supabase manda un código (SMTP propio) para confirmarlas y recuperarlas. Las viejas son `usuario@cuentas.viejus.github.io`, que no recibe nada; se recuperan con un código del que solo se guarda la huella, o agregan un email.
- No mires fotos ni progreso de otras cuentas. Para diagnosticar alcanza con conteos y registros.

## Textos y diseño

- Voseo. Texto que informa y nada más: sin festejos, chistes ni frases motivacionales.
- Nada de datos del dueño en la página (mail, teléfono): el repositorio y la app son públicos.
- Tipografías: Gloock para títulos, Gabarito para el resto. Color por mes en `--c`. Modo claro y oscuro siempre.
- Flyouts y diálogos aparecen y se van con fundido de 250 ms. En el inicio, el hover resalta, no mueve.
- Probá en 340, 390, 920 y 1280 px. En touch, 44 px mínimo.
- No dibujes personajes ni obras con derechos en las consignas ni en las tapas.
