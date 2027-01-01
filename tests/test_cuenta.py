CLAVE = 'clave-de-prueba-1'


MAIL = 'maria@ejemplo.com'


def test_validacion_en_cada_campo(abre):
    d = abre(); g = d.g
    g.click('#ba-c'); g.click('[data-v=crear] .ir')
    assert d.error() == 'Escribí tu email. / Elegí una contraseña.'
    g.fill('#cr-u', 'maria'); g.fill('#cr-c', 'abc'); g.click('[data-v=crear] .ir')
    assert 'Revisá el email' in d.error() and 'Faltan 5 caracteres' in d.error()


def test_crear_con_email_pide_el_codigo(abre, servidor):
    a, b = abre(), abre(); g = a.g
    g.click('#ba-c'); g.fill('#cr-u', 'Maria@Ejemplo.com'); g.fill('#cr-c', CLAVE); g.click('[data-v=crear] .ir')
    g.wait_for_selector('#ma-k:visible'); assert not g.is_visible('#ma-c')
    g.fill('#ma-k', '000000' if servidor.otp[MAIL] != '000000' else '111111'); g.click('[data-v=mail] .ir'); g.wait_for_timeout(500)
    assert 'venció' in a.error() and g.is_visible('#ba-c') is not None
    a.escribe_el_mail(MAIL); g.wait_for_timeout(1200)
    assert a.aviso().startswith('Tu cuenta está lista')
    b.cuenta(MAIL, CLAVE)
    assert b.g.inner_text('#ba-u .nom') == 'maria'


def test_recuperar_por_mail(abre, servidor):
    a, b = abre(), abre(); a.cuenta(MAIL, CLAVE, crear=True)
    g = b.g
    g.click('#ba-e'); g.click('[data-ir=olvide]'); g.fill('#om-e', MAIL); g.click('[data-v=olvide] .ir')
    g.wait_for_selector('#ma-c:visible'); g.fill('#ma-c', 'clave-nueva-2'); b.escribe_el_mail(MAIL); g.wait_for_timeout(1500)
    assert b.aviso() == 'Contraseña cambiada. Ya entraste.' and servidor.us[MAIL][0] == 'clave-nueva-2'
    a.sincroniza()
    assert 'Se cerró tu sesión' in a.aviso()


def test_cuenta_vieja_agrega_email(abre, servidor):
    a, b = abre(), abre(); g = a.g
    a.dibuja(1); a.cuenta('maria', CLAVE, crear=True)
    g.click('#ba-u'); g.click('[data-ir=email]'); g.fill('#em-e', MAIL); g.fill('#em-a', 'no-es-esta'); g.click('[data-v=email] .ir'); g.wait_for_timeout(500)
    assert 'no es correcta' in a.error()
    g.fill('#em-a', CLAVE); g.click('[data-v=email] .ir'); a.escribe_el_mail(MAIL); g.wait_for_timeout(1200)
    assert a.aviso().startswith('Listo')
    g.click('#ba-u'); assert not g.is_visible('[data-ir=email]') and not g.is_visible('[data-ir=nuevo]')
    b.cuenta(MAIL, CLAVE); assert b.hechas() == ['1'] and b.g.inner_text('#ba-u .nom') == 'maria'


def test_entrar_mal_y_sin_conexion(abre):
    a, b = abre(), abre(ancho=390, alto=844)
    a.cuenta('maria', CLAVE, crear=True)
    b.cuenta('maria', 'otra-clave-mal')
    assert 'no son correctos' in b.error()
    b.ctx.set_offline(True); b.g.fill('#en-c', CLAVE); b.g.click('[data-v=entrar] .ir'); b.g.wait_for_timeout(400)
    assert 'No hay conexión' in b.error() and b.g.input_value('#en-u') == 'maria'


def test_recuperar_con_codigo_las_cuentas_viejas(abre, servidor):
    a, b = abre(), abre()
    a.cuenta('maria', CLAVE, crear=True)
    g = a.g
    g.click('#ba-u'); g.click('[data-ir=nuevo]'); g.fill('#nu-a', CLAVE); g.click('[data-v=nuevo] .ir')
    g.wait_for_selector('#co-k:visible'); k = a.codigo(); g.click('#accx')
    g = b.g
    g.click('#ba-e'); g.click('[data-ir=olvide]'); g.click('[data-ir=codviejo]')
    g.fill('#ol-u', 'maria'); g.fill('#ol-k', 'A' * 16); g.fill('#ol-c', 'clave-nueva-2'); g.click('[data-v=codviejo] .ir'); g.wait_for_timeout(500)
    assert 'no coinciden' in b.error()
    g.fill('#ol-k', k.lower().replace('-', ' ')); g.click('[data-v=codviejo] .ir'); g.wait_for_timeout(1000)
    assert b.codigo() not in (None, k)
    a.sincroniza()
    assert 'Se cerró tu sesión' in a.aviso()


def test_cambiar_clave_y_borrar_piden_la_actual(abre, servidor):
    a = abre(); g = a.g
    a.dibuja(1); a.cuenta('maria', CLAVE, crear=True)
    g.click('#ba-u'); g.click('[data-ir=clave]'); g.fill('#ca-a', 'no-es-esta'); g.fill('#ca-c', 'clave-nueva-2'); g.click('[data-v=clave] .ir'); g.wait_for_timeout(400)
    assert 'no es correcta' in a.error()
    g.fill('#ca-a', CLAVE); g.click('[data-v=clave] .ir'); g.wait_for_timeout(900)
    assert a.aviso() == 'Contraseña cambiada.'
    g.click('#ba-u'); g.click('[data-ir=borrar]'); g.fill('#bo-a', 'clave-nueva-2'); g.click('[data-v=borrar] .ir'); g.wait_for_timeout(2500)
    assert not servidor.us and not servidor.ft and a.hechas() == [] and g.is_visible('#ba-c')


def test_cuenta_borrada_desde_otro_lado_cierra_la_sesion(abre, servidor):
    a = abre(); g = a.g
    a.dibuja(1); a.cuenta('maria', CLAVE, crear=True)
    servidor.us.clear()
    a.sincroniza()
    assert 'Se cerró tu sesión' in a.aviso() and g.is_visible('#ba-c')
    assert a.hechas() == ['1'], 'lo del dispositivo queda'
