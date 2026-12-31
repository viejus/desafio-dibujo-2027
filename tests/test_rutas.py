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
