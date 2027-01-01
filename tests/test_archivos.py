import re
from conftest import RAIZ


def test_todo_el_codigo_esta_en_la_lista_sin_conexion():
    sw = (RAIZ / 'sw.js').read_text()
    lista = re.search(r"\[([^\]]*)\]\.map\(n => `js/", sw).group(1)
    assert sorted(re.findall(r"'(\w+)'", lista)) == sorted(p.stem for p in (RAIZ / 'js').glob('*.js'))
    assert "'estilos.css'" in sw
