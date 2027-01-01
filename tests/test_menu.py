import pytest


def test_mas_abre_cada_hoja_y_atras_vuelve(abre):
    for ancho in (340, 1280):
        d = abre(ancho=ancho); g = d.g
        for hoja in ('drec', 'dcopia', 'dcom', 'dcomo'):
            g.click('#mas'); g.click(f'[data-abre={hoja}]')
            assert g.is_visible(f'#{hoja}')
            g.wait_for_timeout(200); g.go_back(); g.wait_for_timeout(400)
            assert not g.is_visible(f'#{hoja}') and g.is_visible('#mml'), hoja
            g.go_back(); g.wait_for_timeout(400)
            assert not g.is_visible('#mml')
        assert not g.is_visible('[data-abre=dins]')
        assert g.evaluate('document.documentElement.scrollWidth') <= ancho


def test_inicio_termina_en_los_cuadernos(abre):
    g = abre(ancho=390).g
    assert g.evaluate("[...document.querySelector('#ini').children].filter(e=>e.offsetHeight).sort((a,b)=>a.getBoundingClientRect().bottom-b.getBoundingClientRect().bottom).at(-1).id") == 'bib'


def test_la_copia_desde_el_festejo_abre_la_hoja(abre):
    d = abre(); g = d.g
    g.evaluate("()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('no'))}")
    d.dibuja(3)
    # el botón del festejo solo aparece con siete dibujos sin copia: se aprieta directo
    g.evaluate("document.querySelector('#hecr button').click()"); g.wait_for_timeout(800)
    assert g.is_visible('#dcopia') and g.input_value('#coma').startswith('DIBUJO2027-')
    assert not d.en_cuaderno()
