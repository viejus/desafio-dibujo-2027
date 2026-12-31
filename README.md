# Desafío de dibujo 2027

Doce cuadernos, uno por mes. Un dibujo por día.

**https://viejus.github.io/desafio-dibujo-2027/**

Cada página trae siete ideas, una por categoría. Elegís una, dibujás en papel o digital y subís la foto. El progreso y las fotos quedan solo en el navegador de cada persona: no hay cuentas ni servidor.

## Publicarlo

1. En el repositorio: **Settings → Pages**.
2. En *Source*, **Deploy from a branch**. Rama `main`, carpeta `/ (root)`. **Save**.
3. En unos minutos queda en la dirección de arriba.

Si el repositorio tiene otro nombre o está en otra cuenta, cambiá la dirección en `og:url` y `og:image`, al principio de `index.html`. Es solo para la vista previa del link.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | Toda la app: estilos, ideas y código |
| `sw.js` | Hace que funcione sin conexión |
| `manifest.webmanifest`, `icono-*.png` | Para instalarla como app |
| `vista-previa.jpg` | Imagen que aparece al compartir el link |
| `recordatorios/` | Aviso diario para el calendario de Apple, uno por horario |
| `fonts/` | Gabarito y Gloock, con licencia SIL Open Font |

Es una página estática, sin nada que compilar.
