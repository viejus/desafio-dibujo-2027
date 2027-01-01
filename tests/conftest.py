"""Levanta la app y un Supabase falso en puertos libres. Nunca toca el proyecto real."""
import http.server, os, pathlib, re, secrets, threading, time
from datetime import datetime
import pytest
from playwright.sync_api import sync_playwright
import supabase_falso as falso

RAIZ = pathlib.Path(__file__).resolve().parent.parent
INTERNO = '@cuentas.viejus.github.io'
# las páginas se abren el día que les toca: sin hora propia, las pruebas corren como si fuera el 31/1/2027
CORRIDA = int((datetime(2027, 1, 31, 12).timestamp() - time.time()) * 1000)
RELOJ = '''{const O=Date,d=%d;window.Date=class extends O{constructor(...a){a.length?super(...a):super(O.now()+d)}static now(){return O.now()+d}}}''' % CORRIDA
FOTO = str(RAIZ / 'tests' / 'foto.jpg')


def sirve(clase):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), clase)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, f'http://localhost:{s.server_port}'


@pytest.fixture(scope='session')
def url():
    s1, api = sirve(falso.H)

    class App(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **k):
            super().__init__(*a, directory=str(RAIZ), **k)

        def log_message(self, *a):
            pass

        def do_GET(self):
            if self.path.split('?')[0].split('#')[0] != '/js/cuenta.js':
                return super().do_GET()
            js, n = re.subn(r'https://[a-z]{20}\.supabase\.co', api, (RAIZ / 'js' / 'cuenta.js').read_text())
            assert n, 'no encontré la dirección de Supabase para reemplazarla'
            b = js.encode()
            self.send_response(200)
            self.send_header('Content-Type', 'text/javascript')
            self.send_header('Content-Length', str(len(b)))
            self.end_headers()
            self.wfile.write(b)

    s2, app = sirve(App)
    yield app + '/'
    s1.shutdown(); s2.shutdown()


@pytest.fixture(scope='session')
def navegador():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
        yield b
        b.close()


@pytest.fixture
def servidor():
    falso.B.__init__()
    return falso.B


class Disp:
    """Un dispositivo: contexto propio, así cada uno tiene su almacenamiento."""

    def __init__(self, nav, url, ancho=1280, alto=800, hora=None, tactil=False, quieto=True, oscuro=False, ruta=''):
        self.ctx = nav.new_context(viewport={'width': ancho, 'height': alto}, service_workers='block', has_touch=tactil,
                                   is_mobile=tactil, color_scheme='dark' if oscuro else 'light',
                                   reduced_motion='reduce' if quieto else 'no-preference')
        if not hora:
            self.ctx.add_init_script(RELOJ)
        self.g = g = self.ctx.new_page()
        self.errores = []
        g.on('pageerror', lambda e: self.errores.append(str(e)))
        if hora:
            g.clock.install(time=hora)
        g.goto(url + ruta)
        if hora:
            g.clock.run_for(800)
        g.wait_for_function("document.querySelector('#pags button') && !document.querySelector('#ops button')?.disabled")

    def en_cuaderno(self):
        return self.g.evaluate("document.documentElement.classList.contains('app')")

    def inicio(self):
        if self.en_cuaderno():
            self.g.click('#casa')
            self.g.wait_for_timeout(200)

    def pagina(self, n):
        if not self.en_cuaderno():
            self.g.click('#entra')
            self.g.wait_for_timeout(300)
        self.g.click(f'#pags button:nth-child({n})')
        self.g.wait_for_timeout(300)

    def cierra_festejo(self):
        if self.g.evaluate("document.querySelector('#hec').open"):
            self.g.click('#heco')
            self.g.wait_for_timeout(350)

    def dibuja(self, n, categoria=1, foto=None):
        self.pagina(n)
        self.g.click(f'#ops button:nth-child({categoria})')
        self.g.wait_for_timeout(300)
        if foto:
            self.g.set_input_files('#file', foto)
            self.g.wait_for_selector('#enc[open]')
            self.g.click('#eok')
        else:
            self.g.click('#mnu')
            self.g.wait_for_timeout(200)
            self.g.click('#listo')
        self.g.wait_for_timeout(700)
        self.cierra_festejo()

    def hechas(self):
        """Páginas hechas del mes: '3' marcada, '3F' con foto a la vista, '3?' con foto que falta bajar."""
        return self.g.evaluate("""[...document.querySelectorAll('#pags button:not([hidden])')].flatMap((b,i)=>!b.classList.contains('ok')?[]:
          [(i+1)+(b.classList.contains('con')?(b.style.backgroundImage.includes('blob')?'F':'?'):'')])""")

    def cuenta(self, usuario, clave, crear=False):
        """Crea o entra. Con «usuario» sin arroba, crea una cuenta vieja (con código) y lo devuelve."""
        g = self.g
        self.inicio()
        if crear and '@' not in usuario:
            usuario = usuario.lower()
            if usuario + INTERNO in falso.B.us:
                raise AssertionError('ese usuario ya existe')
            h = secrets.token_hex(16)
            falso.B.us[usuario + INTERNO] = (clave, f'{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:]}')
            crear = False
        g.click('#ba-c' if crear else '#ba-e')
        g.fill('#cr-u' if crear else '#en-u', usuario)
        g.fill('#cr-c' if crear else '#en-c', clave)
        g.click(f"[data-v={'crear' if crear else 'entrar'}] .ir")
        if crear:
            self.escribe_el_mail(usuario)
        g.wait_for_timeout(1200)

    def escribe_el_mail(self, email):
        self.g.wait_for_selector('#ma-k:visible')
        self.g.fill('#ma-k', falso.B.otp[email.lower()])
        self.g.click('[data-v=mail] .ir')

    def codigo(self):
        g = self.g
        if not g.is_visible('#co-k'):
            return None
        k = g.inner_text('#co-k')
        g.check('#co-o')
        g.click('[data-v=codigo] .ir')
        g.wait_for_timeout(300)
        return k

    def error(self):
        return self.g.evaluate("[...acc.querySelectorAll('form:not([hidden]) :is(.err,.ale)')].map(e=>e.textContent).filter(Boolean).join(' / ')")

    def aviso(self):
        return self.g.evaluate("tos.hidden?'':tos.textContent")

    def sincroniza(self):
        self.g.evaluate("dispatchEvent(new Event('online'))")
        self.g.wait_for_timeout(1300)


@pytest.fixture
def abre(navegador, url, servidor):
    L = []

    def f(**k):
        d = Disp(navegador, url, **k)
        L.append(d)
        return d

    yield f
    errores = [e for d in L for e in d.errores]
    for d in L:
        d.ctx.close()
    assert not errores, errores
