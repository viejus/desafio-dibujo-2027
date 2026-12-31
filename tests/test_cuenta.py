CLAVE = 'clave-de-prueba-1'


def test_validacion_en_cada_campo(abre):
    d = abre(); g = d.g
    g.click('#ba-c'); g.click('[data-v=crear] .ir')
    assert d.error() == 'Elegí un usuario. / Elegí una contraseña.'
    g.fill('#cr-u', 'Jo'); g.fill('#cr-c', 'abc'); g.click('[data-v=crear] .ir')
    assert 'Muy corto' in d.error() and 'Faltan 5 caracteres' in d.error()


def test_crear_guardar_codigo_y_repetido(abre, servidor):
    a, b = abre(), abre()
    k = a.cuenta('Maria', CLAVE, crear=True)
    assert len(k) == 19 and a.g.inner_text('#ba-u .nom') == 'maria'
    b.cuenta('maria', CLAVE, crear=True)
    assert 'ya existe' in b.error()


def test_entrar_mal_y_sin_conexion(abre):
    a, b = abre(), abre(ancho=390, alto=844)
    a.cuenta('maria', CLAVE, crear=True)
    b.cuenta('maria', 'otra-clave-mal')
    assert 'no son correctos' in b.error()
    b.ctx.set_offline(True); b.g.fill('#en-c', CLAVE); b.g.click('[data-v=entrar] .ir'); b.g.wait_for_timeout(400)
    assert 'No hay conexión' in b.error() and b.g.input_value('#en-u') == 'maria'


def test_recuperar_cierra_las_otras_sesiones(abre):
    a, b = abre(), abre()
    k = a.cuenta('maria', CLAVE, crear=True)
    g = b.g
    g.click('#ba-e'); g.click('[data-ir=olvide]')
    g.fill('#ol-u', 'maria'); g.fill('#ol-k', 'A' * 16); g.fill('#ol-c', 'clave-nueva-2'); g.click('[data-v=olvide] .ir'); g.wait_for_timeout(500)
    assert 'no coinciden' in b.error()
    g.fill('#ol-k', k.lower().replace('-', ' ')); g.click('[data-v=olvide] .ir'); g.wait_for_timeout(1000)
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
