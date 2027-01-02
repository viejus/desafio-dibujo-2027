# Pendientes

## 1. Terminar de probar las cuentas con email

Publicadas. El recupero por mail está probado contra el servidor real, y el código confirma la cuenta.

- [x] Crear una cuenta desde cero en la app publicada
- [ ] Agregar email a una cuenta con usuario
- [ ] Que el mail no caiga en spam en otros correos (Outlook, Yahoo)

Si dejan de llegar los códigos, mirar los registros de Auth: el error 535 es la contraseña de aplicación del Gmail de la app.

## Revisar con IA (en la rama, sin publicar)

- [ ] Cargar el secreto `ANTHROPIC_API_KEY` en Supabase, con un límite de gasto en la consola de Anthropic
- [ ] Desplegar la función `revisar` y publicar
- [ ] Probarla con un dibujo real: nunca se llamó a la API de verdad

## 2. Verificar en dispositivos reales

- [x] Crear cuenta y subir una foto desde iPhone, contra el servidor real
- [x] Ver esa foto en un segundo dispositivo
- [x] Recuperar la contraseña con el código por mail, contra el servidor real
- [ ] Timer en iPhone: que la pantalla no se apague y que suene
- [ ] Recordatorio en el calendario de Apple
- [ ] Compartir una lámina a WhatsApp
- [ ] En Android, "atrás" dos veces en la pantalla del código de recuperación: no tiene que perderse
- [ ] Ver las fotos en la app real con Brave y sus protecciones puestas (en la página de prueba no se veían)

Límites de las direcciones: en iPhone un link abre Safari, no la app instalada (el progreso es otro), y la app instalada no muestra la dirección para copiarla.

## 3. Después de unas semanas de uso

Solo si el grupo sigue dibujando:

- **Ver los dibujos de los demás** el mismo día. Es lo que más le falta al producto. Requiere grupos con invitación, que cada persona elija qué comparte y poder sacar imágenes.
- **Avisar solo a quien no dibujó.** Requiere notificaciones push desde el servidor y la app instalada.

## Límites del plan gratis de Supabase

1 GB para fotos y el proyecto se pausa tras una semana sin uso. Hay un tope de 150 cuentas en `alta_permitida()`. La protección contra contraseñas filtradas está apagada: revisar si el plan la permite.
