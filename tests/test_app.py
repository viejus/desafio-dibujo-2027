from datetime import datetime
import pytest
from conftest import FOTO


@pytest.mark.parametrize('ancho,alto', [(340, 640), (390, 844), (920, 700), (1280, 720), (1920, 1080)])
def test_nada_desborda(abre, ancho, alto):
    d = abre(ancho=ancho, alto=alto)
    ancha = lambda: d.g.evaluate('document.documentElement.scrollWidth - innerWidth')
    assert ancha() == 0
    d.pagina(1); assert ancha() == 0
    d.g.click('#ops button:nth-child(1)'); d.g.wait_for_timeout(300); assert ancha() == 0


def test_cuenta_regresiva_desde_las_20(abre):
    d = abre(hora=datetime(2027, 1, 5, 19, 59, 57)); g = d.g
    assert not g.is_visible('#resta')
    g.clock.run_for(4000); assert g.is_visible('#resta')
    g.clock.set_system_time(datetime(2027, 1, 5, 23, 59, 57)); g.clock.run_for(5000)
    assert not g.is_visible('#resta')


def test_timer_termina_y_deja_subir(abre):
    d = abre(hora=datetime(2027, 1, 5, 17)); g = d.g
    g.click('#entra'); g.clock.run_for(1500); g.click('#ops button:nth-child(1)'); g.clock.run_for(800)
    g.click('#cron [data-m="10"]'); g.clock.run_for(5 * 60000)
    assert g.get_attribute('#tmt', 'aria-label') in ('5:00', '5:01')
    g.reload(); g.clock.run_for(1200); g.wait_for_timeout(300); assert g.is_visible('#tmr'), 'se retoma al volver a abrir'
    g.clock.run_for(6 * 60000); assert g.is_visible('#tms')
    with g.expect_file_chooser() as f:
        g.click('#tms')
    f.value.set_files(FOTO); g.wait_for_selector('#enc[open]')


def test_arrastrar_un_cuaderno_no_mueve_la_pagina(abre):
    d = abre(ancho=390, alto=844, tactil=True, quieto=False); g = d.g
    g.wait_for_timeout(3500); c = d.ctx.new_cdp_session(g)
    sitio = "document.querySelector('#pila [data-k=\"0\"]').style.transform"
    x, y = g.evaluate("(()=>{const r=document.querySelector('#pila [data-k=\"0\"] .tapa').getBoundingClientRect();return[(r.left+r.right)/2,(r.top+r.bottom)/2]})()")
    antes = g.evaluate(sitio)
    c.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
    for i in range(1, 13):
        c.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y - 10 * i}]}); g.wait_for_timeout(16)
    c.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); g.wait_for_timeout(600)
    assert g.evaluate('scrollY') == 0 and g.evaluate(sitio) != antes
