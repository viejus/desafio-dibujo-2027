# Desafío de dibujo 2027

Doce cuadernos, uno por mes. Un dibujo por día.

**https://viejus.github.io/desafio-dibujo-2027/**

Cada página trae siete ideas, una por categoría. Elegís una, dibujás en papel o digital y subís la foto. El progreso y las fotos quedan en el navegador de cada persona. Quien quiera puede crear una cuenta (email y contraseña) para tenerlos en varios dispositivos: se guardan en Supabase, con permisos para que cada cuenta vea solo lo suyo. La dirección y la clave `sb_publishable_` que aparecen en `js/cuenta.js` son públicas por diseño.

## Publicarlo

1. En el repositorio: **Settings → Pages**.
2. En *Source*, **Deploy from a branch**. Rama `main`, carpeta `/ (root)`. **Save**.
3. En unos minutos queda en la dirección de arriba.

Si el repositorio tiene otro nombre o está en otra cuenta, cambiá la dirección en `og:url` y `og:image`, al principio de `index.html`. Es solo para la vista previa del link.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | La página |
| `estilos.css` | Los estilos |
| `js/` | El código, en módulos por tema |
| `sw.js` | Hace que funcione sin conexión |
| `manifest.webmanifest`, `icono-*.png` | Para instalarla como app |
| `vista-previa.jpg` | Imagen que aparece al compartir el link |
| `recordatorios/` | Aviso diario para el calendario de Apple, uno por horario |
| `supabase/` | Base de datos y función de cuentas |
| `tests/` | Pruebas automáticas |
| `docs/` | Pendientes y decisiones |
| `CLAUDE.md` | Guía para trabajar con Claude Code |
| `fonts/` | Gabarito y Gloock, con licencia SIL Open Font |

Es una página estática, sin nada que compilar.
