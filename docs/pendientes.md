# Pendientes

## 1. Probar las direcciones en el teléfono y publicar

Cada pantalla ya tiene su dirección, en la rama `claude/epic-hawking-gi5pb9`. No va a `main` hasta que el dueño la pruebe y lo confirme.

- [ ] "Atrás" y "adelante", con el botón y con el gesto
- [ ] "Atrás" con un diálogo abierto: encuadre, festejo, visor, lámina y timer
- [ ] En Android, "atrás" dos veces en la pantalla del código de recuperación: no tiene que perderse
- [ ] Recargar en una página y abrir un link directo

Límites que quedan: en iPhone un link abre Safari, no la app instalada (el progreso es otro), y la app instalada no muestra la dirección para copiarla.

## 2. Recuperar la contraseña con email

Pedido del dueño: anotar el código es un punto flojo; quiere crear la cuenta con email. Primero revisar el recupero actual y proponer, sin cambiar nada antes de que lo apruebe. El correo incluido en Supabase solo llega a miembros de la organización (ver `decisiones.md`): hace falta un SMTP externo, y algunos piden dominio propio. Sin verificar todavía.

## 3. Separar `index.html`

1.500 líneas y 280 KB en un archivo. Partirlo en módulos ES por tema, sin cambiar comportamiento y con las pruebas pasando en cada paso: ideas, estado y guardado, cuaderno, inicio y física, timer, copia de seguridad, cuenta y sincronización; estilos aparte. Se puede sin compilación, sumando los archivos nuevos a la lista de `sw.js`. Decidir con el dueño si vale la pena pasar a una herramienta de compilación.

`RUTA` ya es un bloque aparte y puede ser su propio módulo. Las pruebas cambian la dirección de Supabase solo en `index.html`: si la cuenta se muda, ajustar `tests/conftest.py`.

## 4. Verificar en dispositivos reales

- [x] Crear cuenta y subir una foto desde iPhone, contra el servidor real
- [ ] Ver esa foto en un segundo dispositivo
- [ ] Recuperar la contraseña con el código, contra el servidor real
- [ ] Timer en iPhone: que la pantalla no se apague y que suene
- [ ] Recordatorio en el calendario de Apple
- [ ] Compartir una lámina a WhatsApp

## 5. Después de unas semanas de uso

Solo si el grupo sigue dibujando:

- **Ver los dibujos de los demás** el mismo día. Es lo que más le falta al producto. Requiere grupos con invitación, que cada persona elija qué comparte y poder sacar imágenes.
- **Avisar solo a quien no dibujó.** Requiere notificaciones push desde el servidor y la app instalada.

## Límites del plan gratis de Supabase

1 GB para fotos y el proyecto se pausa tras una semana sin uso. Hay un tope de 150 cuentas en `alta_permitida()`. La protección contra contraseñas filtradas está apagada: revisar si el plan la permite.
