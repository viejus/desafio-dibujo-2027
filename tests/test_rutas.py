from datetime import datetime
import pytest
from conftest import FOTO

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


def abiertos(d):
    return d.g.evaluate("[...document.querySelectorAll('dialog[open]')].map(x=>x.id)")


def test_atras_cierra_el_dialogo_antes_de_cambiar_de_pagina(abre):
    d = abre(); g = d.g
    d.pagina(2)
    g.click('#ops button:nth-child(1)'); g.wait_for_timeout(300)
    g.set_input_files('#file', FOTO); g.wait_for_selector('#enc[open]'); g.wait_for_timeout(200)
    assert atras(d) == '#/enero/2' and abiertos(d) == [] and d.en_cuaderno()
    g.set_input_files('#file', FOTO); g.wait_for_selector('#enc[open]'); g.click('#eok'); g.wait_for_timeout(900)
    assert abiertos(d) == ['hec']
    assert atras(d) == '#/enero/2' and abiertos(d) == []
    g.click('#ver'); g.wait_for_timeout(300)
    assert abiertos(d) == ['visor']
    assert atras(d) == '#/enero/2' and abiertos(d) == []
    assert atras(d).startswith('#/enero/') and d.en_cuaderno()
    assert atras(d) == '#/' and not d.en_cuaderno()


def test_cerrar_un_dialogo_no_deja_entradas(abre):
    d = abre(); g = d.g
    d.pagina(2)
    g.click('#ops button:nth-child(1)'); g.wait_for_timeout(300)
    for cierra in ('#encx', None):
        g.set_input_files('#file', FOTO); g.wait_for_selector('#enc[open]'); g.wait_for_timeout(200)
        g.click(cierra) if cierra else g.keyboard.press('Escape')
        g.wait_for_timeout(300)
    assert atras(d).startswith('#/enero/') and d.en_cuaderno()
    assert atras(d) == '#/' and not d.en_cuaderno()


def test_timer_con_direcciones(abre):
    d = abre(hora=datetime(2027, 1, 5, 17)); g = d.g
    corre = lambda ms=800: (g.clock.run_for(ms), g.wait_for_timeout(200))
    g.click('#entra'); corre(1500)
    pagina = g.evaluate('location.hash')
    g.click('#ops button:nth-child(1)'); corre()
    g.click('#cron [data-m="10"]'); corre()
    g.go_back(); corre()
    assert abiertos(d) == [] and g.evaluate('location.hash') == pagina and g.is_visible('#crov'), 'sigue andando'
    g.click('#crov'); corre()
    g.reload(); corre(1200)
    assert abiertos(d) == ['tmr'] and g.evaluate('location.hash') == pagina
    g.go_back(); corre()
    assert abiertos(d) == [] and g.evaluate('location.hash') == pagina and d.en_cuaderno()
    # un link a otra página con el timer en marcha: gana el timer, y «atrás» llega al link
    g.goto(g.url.split('#')[0] + '#/marzo/3'); g.reload(); corre(1200)
    assert abiertos(d) == ['tmr'] and g.evaluate('location.hash') == pagina
    g.go_back(); corre(); g.go_back(); corre()
    assert g.evaluate('location.hash') == '#/marzo/3'


@pytest.mark.parametrize('ruta,vista', [('#/entrar', 'entrar'), ('#/crear-cuenta', 'crear'), ('#/recuperar', 'olvide')])
def test_link_directo_a_la_cuenta(abre, ruta, vista):
    d = abre(ruta=ruta)
    for _ in range(2):
        d.g.wait_for_selector(f'[data-v={vista}]:visible')
        assert donde(d) == ruta
        d.g.reload(); d.g.wait_for_timeout(600)
    assert atras(d) == '#/' and abiertos(d) == []


@pytest.mark.parametrize('ruta', ['#/cuenta', '#/cuenta/clave', '#/cuenta/codigo', '#/cuenta/borrar'])
def test_sin_sesion_la_cuenta_pide_entrar(abre, ruta):
    d = abre(ruta=ruta)
    d.g.wait_for_selector('[data-v=entrar]:visible')
    assert donde(d) == '#/entrar'


def test_historial_de_la_cuenta(abre):
    d = abre(); g = d.g
    d.pagina(3); d.inicio(); g.wait_for_timeout(200)
    g.click('#ba-e'); g.wait_for_timeout(300)
    assert donde(d) == '#/entrar' and g.title().startswith('Entrar')
    g.click('[data-v=entrar] [data-ir=crear]'); g.wait_for_timeout(200)
    assert donde(d) == '#/crear-cuenta'
    assert atras(d) == '#/entrar' and g.is_visible('[data-v=entrar]')
    assert adelante(d) == '#/crear-cuenta' and g.is_visible('[data-v=crear]')
    g.click('#accx'); g.wait_for_timeout(300)
    assert donde(d) == '#/' and abiertos(d) == []
    assert atras(d) == '#/enero/3'


def test_el_codigo_no_tiene_direccion_ni_se_pierde(abre):
    d = abre(); g = d.g
    d.cuenta('ana', 'una-clave-larga', crear=True)
    g.click('#ba-u'); g.click('[data-ir=nuevo]'); g.fill('#nu-a', 'una-clave-larga'); g.click('[data-v=nuevo] .ir')
    g.wait_for_selector('#co-k:visible'); g.wait_for_timeout(300)
    assert donde(d) == '#/'
    codigo = g.inner_text('#co-k')
    assert atras(d) == '#/' and g.inner_text('#co-k') == codigo
    d.codigo(); g.click('#accx'); g.wait_for_timeout(300)
    assert donde(d) == '#/' and abiertos(d) == []
    # con sesión, cada pantalla de la cuenta tiene la suya y cambiar la contraseña no deja entradas
    g.click('#ba-u'); g.wait_for_timeout(300)
    assert donde(d) == '#/cuenta'
    g.click('[data-v=cuenta] [data-ir=clave]'); g.wait_for_timeout(200)
    assert donde(d) == '#/cuenta/clave'
    g.fill('#ca-a', 'una-clave-larga'); g.fill('#ca-c', 'otra-clave-larga'); g.click('[data-v=clave] .ir')
    g.wait_for_timeout(1500)
    assert donde(d) == '#/' and abiertos(d) == []
    g.goto(g.url.split('#')[0] + '#/entrar'); g.wait_for_timeout(500)
    assert donde(d) == '#/cuenta' and g.is_visible('[data-v=cuenta]')
