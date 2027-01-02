# un papel gris con una sombra de un lado y un trazo, como una foto del teléfono
FOTO = """()=>new Promise(r=>{const c=document.createElement('canvas');c.width=600;c.height=846;const g=c.getContext('2d');
  const s=g.createLinearGradient(0,0,600,0);s.addColorStop(0,'#c9c5bb');s.addColorStop(1,'#8d8a83');g.fillStyle=s;g.fillRect(0,0,600,846);
  g.fillStyle='#4a4743';g.fillRect(100,400,400,30);r(c.toDataURL('image/png').split(',')[1])})"""
LUZ = """()=>{const c=document.querySelector('#ecv'),g=c.getContext('2d'),w=c.width,h=c.height,v=(x,y)=>g.getImageData(x*w|0,y*h|0,1,1).data[0];
  return[v(.1,.2),v(.9,.2),v(.5,.49)]}"""


def test_mejorar_aclara_el_papel_y_conserva_el_trazo(abre):
    import base64
    d = abre(); g = d.g
    d.pagina(3); g.click('#ops button:nth-child(1)'); g.wait_for_timeout(300)
    g.set_input_files('#file', files=[{'name': 'f.png', 'mimeType': 'image/png', 'buffer': base64.b64decode(g.evaluate(FOTO))}])
    g.wait_for_selector('#enc[open]'); g.wait_for_timeout(300)
    antes = g.evaluate(LUZ)
    g.click('#eme'); g.wait_for_timeout(300)
    izq, der, trazo = g.evaluate(LUZ)
    assert g.get_attribute('#eme', 'aria-pressed') == 'true'
    assert izq > 235 and der > 235 and trazo < 110, (antes, izq, der, trazo)
    g.click('#eme'); g.wait_for_timeout(300)
    assert g.evaluate(LUZ) == antes
    g.click('#eme'); g.click('#esi'); g.wait_for_timeout(2500)
    d.cierra_festejo()
    assert d.hechas() == ['3F']


def test_alejar_llena_lo_vacio_y_borrar_entra_en_el_menu(abre):
    import base64
    d = abre(); g = d.g
    d.pagina(3); g.click('#ops button:nth-child(1)'); g.wait_for_timeout(300)
    g.set_input_files('#file', files=[{'name': 'f.png', 'mimeType': 'image/png', 'buffer': base64.b64decode(g.evaluate(FOTO))}])
    g.wait_for_selector('#enc[open]'); g.wait_for_timeout(300)
    g.eval_on_selector('#ezo', "e=>{e.value=.4;e.dispatchEvent(new Event('input'))}")
    # la esquina queda fuera de la foto: tiene que haber desenfoque del papel gris, no blanco
    assert g.evaluate("(()=>{const c=document.querySelector('#ecv');return c.getContext('2d').getImageData(4,4,1,1).data[0]})()") < 230
    g.click('#eok'); g.wait_for_timeout(900)
    d.cierra_festejo()
    g.click('#mnu'); g.click('#listo'); g.wait_for_timeout(300)
    assert g.evaluate("(()=>{const m=document.querySelector('#menu'),b=document.querySelector('#listo');return b.scrollWidth<=b.clientWidth&&b.getBoundingClientRect().right<=m.getBoundingClientRect().right&&m.getBoundingClientRect().left>=0})()")


def test_dibujo_vertical_se_ve_entero_en_la_hoja_y_en_grande(abre):
    import base64
    d = abre(ancho=1280); g = d.g
    d.pagina(3); g.click('#ops button:nth-child(1)'); g.wait_for_timeout(300)
    g.set_input_files('#file', files=[{'name': 'f.png', 'mimeType': 'image/png', 'buffer': base64.b64decode(g.evaluate(FOTO))}])
    g.wait_for_selector('#enc[open]'); g.click('#eok'); g.wait_for_timeout(900)
    d.cierra_festejo()
    assert g.evaluate("getComputedStyle(document.querySelector('#img')).objectFit") == 'contain'
    g.click('#ver'); g.wait_for_timeout(600)
    alto, cabe = g.evaluate("[document.querySelector('#tira img').getBoundingClientRect().height,document.querySelector('#tira').clientHeight]")
    assert alto <= cabe + 1
