# Pendientes

## 1. Direcciones propias para cada pantalla

Hoy todo corre en la misma URL: no se puede compartir una página, el botón "atrás" sale de la app y recargar vuelve al inicio.

GitHub Pages no reescribe rutas, así que conviene usar `#/`: no necesita servidor, no toca el service worker y la dirección actual sigue funcionando.

| Pantalla | Dirección |
| --- | --- |
| Inicio | `#/` |
| Tapa de un cuaderno | `#/enero` |
| Una página | `#/enero/12` |
| Resumen del mes | `#/enero/resumen` |
| Entrar, crear, recuperar | `#/entrar`, `#/crear-cuenta`, `#/recuperar` |
| Cuenta | `#/cuenta`, `#/cuenta/clave`, `#/cuenta/codigo`, `#/cuenta/borrar` |

Listo cuando:

- "Atrás" y "adelante" recorren lo mismo que la persona recorrió, y "atrás" cierra un diálogo antes que cambiar de página.
- Pasar páginas con flechas, dedo o rueda **reemplaza** la entrada del historial. Elegir un día, un mes o una pantalla **agrega** una.
- Recargar deja en el mismo lugar. Una dirección inválida va al inicio.
- Un link a una página abre esa página en el dispositivo de quien lo recibe, con su propio progreso.
- El título de la pestaña cambia con la pantalla.
- El código de recuperación no tiene dirección: no se puede volver a él.
- El timer en marcha se retoma igual.
- Hay pruebas de historial, recarga y link directo.

Los puntos de entrada actuales son `ir()`, `voltea()`, `entrar()`, `volverInicio()` y, para la cuenta, `muestra()` y `cierra()` dentro de `NU`.

## 2. Separar `index.html`

1.500 líneas y 280 KB en un archivo. Partirlo en módulos ES por tema, sin cambiar comportamiento y con las pruebas pasando en cada paso: ideas, estado y guardado, cuaderno, inicio y física, timer, copia de seguridad, cuenta y sincronización; estilos aparte. Se puede sin compilación, sumando los archivos nuevos a la lista de `sw.js`. Decidir con el dueño si vale la pena pasar a una herramienta de compilación.

Mejor hacerlo antes que el punto 1 si las rutas resultan difíciles de meter en el archivo actual.

## 3. Verificar en dispositivos reales

- [x] Crear cuenta y subir una foto desde iPhone, contra el servidor real
- [ ] Ver esa foto en un segundo dispositivo
- [ ] Recuperar la contraseña con el código, contra el servidor real
- [ ] Timer en iPhone: que la pantalla no se apague y que suene
- [ ] Recordatorio en el calendario de Apple
- [ ] Compartir una lámina a WhatsApp

## 4. Después de unas semanas de uso

Solo si el grupo sigue dibujando:

- **Ver los dibujos de los demás** el mismo día. Es lo que más le falta al producto. Requiere grupos con invitación, que cada persona elija qué comparte y poder sacar imágenes.
- **Avisar solo a quien no dibujó.** Requiere notificaciones push desde el servidor y la app instalada.

## Límites del plan gratis de Supabase

1 GB para fotos y el proyecto se pausa tras una semana sin uso. Hay un tope de 150 cuentas en `alta_permitida()`. La protección contra contraseñas filtradas está apagada: revisar si el plan la permite.
