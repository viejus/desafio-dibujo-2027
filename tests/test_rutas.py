import pytest

TITULO = 'Desafío de dibujo 2027'


def donde(d):
    d.g.wait_for_timeout(150)
    return d.g.evaluate('location.hash')


@pytest.mark.parametrize('ruta,titulo', [('#/enero', 'Enero'), ('#/enero/12', '12 de enero'),
                                         ('#/enero/resumen', 'Resumen de enero'), ('#/febrero/28', '28 de febrero')])
def test_link_directo_y_recarga(abre, ruta, titulo):
    d = abre(ruta=ruta)
    for _ in range(2):
        assert donde(d) == ruta and d.en_cuaderno()
        assert d.g.title() == f'{titulo} · {TITULO}'
        d.g.reload(); d.g.wait_for_timeout(500)


@pytest.mark.parametrize('ruta', ['#/febrero/29', '#/enero/0', '#/enero/32', '#/nada', '#/enero/1/x', '#xx'])
def test_direccion_invalida_va_al_inicio(abre, ruta):
    d = abre(ruta=ruta)
    assert donde(d) == '#/' and not d.en_cuaderno() and d.g.title().startswith(TITULO)


def test_link_abre_con_el_progreso_propio(abre):
    a = abre()
    a.dibuja(3)
    a.g.goto(a.g.url.split('#')[0] + '#/enero/3')
    assert a.g.is_visible('#hecho')
    b = abre(ruta='#/enero/3')
    assert not b.g.is_visible('#hecho')


def atras(d):
    d.g.go_back(); d.g.wait_for_timeout(300)
    return donde(d)


def adelante(d):
    d.g.go_forward(); d.g.wait_for_timeout(300)
    return donde(d)


@pytest.mark.parametrize('ancho,quieto', [(390, True), (1280, True), (390, False), (1280, False)])
def test_historial(abre, ancho, quieto):
    d = abre(ancho=ancho, quieto=quieto); g = d.g
    pausa = lambda: g.wait_for_timeout(900)
    g.click('#entra'); pausa()
    primera = donde(d)
    g.click('#pags button:nth-child(12)'); pausa()
    assert donde(d) == '#/enero/12'
    # pasar páginas reemplaza
    g.keyboard.press('ArrowRight'); pausa(); g.click('#sig'); pausa()
    assert donde(d) == '#/enero/14'
    g.click('#resb'); pausa(); g.click('#casa'); pausa()
    assert donde(d) == '#/'
    assert atras(d) == '#/enero/resumen' and d.en_cuaderno()
    assert atras(d) == '#/enero/14'
    assert atras(d) == primera
    assert atras(d) == '#/' and not d.en_cuaderno()
    assert adelante(d) == primera and d.en_cuaderno()
    assert adelante(d) == '#/enero/14'
    g.reload(); pausa()
    assert donde(d) == '#/enero/14'
    assert atras(d) == primera


def test_rueda_reemplaza_y_elegir_mes_agrega(abre):
    d = abre(); g = d.g
    d.pagina(5)
    n = g.evaluate('history.length')
    g.mouse.move(640, 400); g.mouse.wheel(0, 120); g.wait_for_timeout(600)
    assert donde(d) != '#/enero/5' and g.evaluate('history.length') == n
    g.click('#mesb'); g.click('#est button[data-k="2"]'); g.wait_for_timeout(600)
    assert donde(d).startswith('#/marzo/') and g.evaluate('history.length') == n + 1
