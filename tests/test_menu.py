from datetime import datetime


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


def test_el_buscador_no_adelanta_ideas(abre):
    g = abre(hora=datetime(2027, 1, 5, 12)).g
    g.fill('#q', 'de'); g.clock.run_for(500)
    dias = g.evaluate("[...document.querySelectorAll('#qr small')].map(s=>s.textContent)")
    assert dias and all(t.endswith('de enero') and int(t.split(', ')[1].split()[0]) <= 5 for t in dias), dias


def test_solo_fantasia_oscura_va_en_negro(abre):
    for ancho in (390, 1280):
        d = abre(ancho=ancho); g = d.g
        d.pagina(3)
        # en pantalla el orden es Técnico, Objeto, Personaje, Lugar, Bicho, Fantasía oscura, Tema libre
        g.click('#ops button:nth-child(6)'); g.wait_for_timeout(600)
        assert g.inner_text('#tema').strip() == 'Fantasía oscura'
        donde = '#der' if ancho > 900 else '#libro'
        assert g.eval_on_selector(donde, 'e=>getComputedStyle(e).backgroundColor') == 'rgb(21, 19, 18)'
        g.click('#sig'); g.wait_for_timeout(600)
        assert g.eval_on_selector(donde, 'e=>getComputedStyle(e).backgroundColor') != 'rgb(21, 19, 18)'
