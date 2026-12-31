# Pendientes

## 1. Cuentas con email: configurar, probar y publicar

El código está en la rama y pasa las pruebas contra el Supabase falso. **No va a `main` hasta completar esto**: sin la configuración, crear cuenta deja de andar.

- [ ] SMTP en Supabase (Gmail propio de la app, `smtp.gmail.com`, puerto 465). La contraseña de aplicación va solo ahí
- [ ] Plantillas "Reset password" y "Change email address" con `{{ .Token }}` en el texto
- [ ] "Confirm email" prendido, "Secure email change" apagado
- [ ] Desplegar la función `cuenta` (versión 3, sirve también para la app publicada)
- [ ] Probar contra el servidor real. Sin verificar: que el código de recuperación confirme una cuenta recién creada
- [ ] No probar "Agregar email" con una cuenta que se use: después la app publicada no la deja entrar hasta que salga esta versión

## 2. Días futuros cerrados

Pedido del dueño: ver las categorías solo del día y de los anteriores, y no poder subir imágenes a un día posterior a la fecha. A definir: si tampoco se puede marcar sin foto ni usar el timer, y qué muestra una página futura (también llegando por link). No es un candado: las ideas están en el código, que es público, y la fecha es la del teléfono.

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
- [ ] En Android, "atrás" dos veces en la pantalla del código de recuperación: no tiene que perderse
- [ ] Ver las fotos en la app real con Brave y sus protecciones puestas (en la página de prueba no se veían)

Límites de las direcciones: en iPhone un link abre Safari, no la app instalada (el progreso es otro), y la app instalada no muestra la dirección para copiarla.

## 5. Después de unas semanas de uso

Solo si el grupo sigue dibujando:

- **Ver los dibujos de los demás** el mismo día. Es lo que más le falta al producto. Requiere grupos con invitación, que cada persona elija qué comparte y poder sacar imágenes.
- **Avisar solo a quien no dibujó.** Requiere notificaciones push desde el servidor y la app instalada.

## Límites del plan gratis de Supabase

1 GB para fotos y el proyecto se pausa tras una semana sin uso. Hay un tope de 150 cuentas en `alta_permitida()`. La protección contra contraseñas filtradas está apagada: revisar si el plan la permite.
