from conftest import FOTO
CLAVE = 'clave-de-prueba-1'


def test_sin_cuenta_no_sale_nada(abre, servidor):
    a = abre(); a.dibuja(1, foto=FOTO)
    a.g.reload(); a.g.wait_for_timeout(800)
    assert a.hechas() == ['1F'] and servidor.log == []


def test_dos_dispositivos(abre, servidor):
    a, b = abre(), abre(ancho=390, alto=844)
    a.dibuja(1, foto=FOTO); a.dibuja(2, 2); a.cuenta('maria', CLAVE, crear=True)
    b.dibuja(2, 3, FOTO); b.dibuja(5, 4); b.cuenta('maria', CLAVE)
    assert b.hechas() == ['1F', '2F', '5'], 'al entrar se suman; en la misma página gana la que tiene foto'
    a.sincroniza(); assert a.hechas() == ['1F', '2F', '5']
    b.pagina(1); g = b.g
    g.click('#mnu'); g.wait_for_timeout(200); g.click('#listo'); g.wait_for_timeout(200); g.click('#listo'); g.wait_for_timeout(3000)
    a.sincroniza(); assert a.hechas() == ['2F', '5'] and len(servidor.ft) == 1, 'borrar también viaja, y borra la foto del servidor'


def test_sin_conexion_y_servidor_caido(abre, servidor):
    a, b = abre(), abre()
    a.cuenta('maria', CLAVE, crear=True); b.cuenta('maria', CLAVE)
    b.ctx.set_offline(True); b.dibuja(9, foto=FOTO); b.g.wait_for_timeout(2500)
    assert 'Sin conexión' in b.g.text_content('#cus')
    b.ctx.set_offline(False); b.sincroniza(); a.sincroniza(); assert a.hechas() == ['9F']
    servidor.caido = True; a.dibuja(11); a.g.wait_for_timeout(2600); servidor.caido = False
    a.g.reload(); a.g.wait_for_timeout(1500); b.sincroniza(); assert b.hechas() == ['9F', '11']


def test_token_vencido_se_renueva(abre, servidor):
    a, b = abre(), abre()
    a.cuenta('maria', CLAVE, crear=True); b.cuenta('maria', CLAVE)
    servidor.tk.clear(); b.dibuja(12); b.g.wait_for_timeout(3000); a.sincroniza()
    assert a.hechas() == ['12']


def test_salir_limpia_y_no_mezcla_cuentas(abre):
    a = abre(); g = a.g
    a.dibuja(1, foto=FOTO); a.cuenta('maria', CLAVE, crear=True)
    g.click('#ba-u'); g.click('#cuo'); g.wait_for_timeout(2500); assert a.hechas() == []
    a.cuenta('ana', CLAVE, crear=True); assert a.hechas() == []
    g.click('#ba-u'); g.click('#cuo'); g.wait_for_timeout(2500)
    a.cuenta('maria', CLAVE); a.g.wait_for_timeout(600); assert a.hechas() == ['1F']
