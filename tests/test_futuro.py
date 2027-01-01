from datetime import datetime
from conftest import FOTO


def corre(d, ms=900):
    d.g.clock.run_for(ms)
    d.g.wait_for_timeout(200)


def test_pagina_futura_no_muestra_ideas_ni_deja_subir(abre):
    for ancho in (390, 1280):
        d = abre(hora=datetime(2027, 1, 5, 17), ancho=ancho, ruta='#/enero/6'); g = d.g
        corre(d)
        assert g.inner_text('#vacia em') == 'Disponible desde el 6 de enero.'
        for x in ('#ops', '#azar', '#subir', '#idea', '#mnu', '#cron'):
            assert not g.is_visible(x), x
        g.set_input_files('#file', FOTO); corre(d)
        assert not g.evaluate("document.querySelector('#enc').open") and d.hechas() == []
        g.click('#ant'); corre(d)
        assert g.is_visible('#ops') and not g.is_visible('#vacia em:has-text("Disponible")')


def test_se_abre_a_medianoche(abre):
    d = abre(hora=datetime(2027, 1, 5, 23, 59, 57), ruta='#/enero/6'); g = d.g
    assert not g.is_visible('#ops')
    corre(d, 6000)
    assert g.is_visible('#ops')


def test_antes_de_2027_el_inicio_no_adelanta_ideas(abre):
    d = abre(hora=datetime(2026, 12, 30, 12))
    corre(d)
    assert d.g.locator('#cats button').count() == 0
