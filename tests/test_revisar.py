from conftest import FOTO


def revisa(g):
    g.click('#mnu'); g.click('#revi'); g.wait_for_timeout(200)
    assert 'Anthropic' in g.inner_text('#revi')
    g.click('#revi'); g.wait_for_timeout(2500)
    return g.inner_text('#nota')


def test_sin_cuenta_no_hay_revision(abre):
    d = abre(); d.dibuja(1, foto=FOTO)
    d.g.click('#mnu')
    assert not d.g.is_visible('#revi')


def test_revisa_solo_al_confirmar_y_muestra_el_resultado(abre, servidor):
    d = abre(); d.cuenta('ana@correo.com', 'clave-larga-1', crear=True); d.dibuja(1, foto=FOTO)
    g = d.g
    assert servidor.rev == []
    assert revisa(g) == 'No parece tener que ver con la consigna. Se ve: una canilla.'
    assert len(servidor.rev) == 1 and ':' in servidor.rev[0]
    assert revisa(g) == 'Llegaste al máximo de revisiones de hoy.'
