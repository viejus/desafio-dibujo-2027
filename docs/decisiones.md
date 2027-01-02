# Decisiones

Lo que ya se probó con el dueño del proyecto. Si vas a proponer algo de esta lista, explicá qué cambió.

## Descartado

- **Idea del día destacada**: "no suma para nada". Las siete ideas pesan lo mismo.
- **Círculos o puntos para los meses**: "simplemente extraños".
- **Título de la categoría que viaja de una hoja a la otra**: "rara". Aparece en su lugar.
- **Flyout con miniaturas al pasar por las categorías**: sobrecomplejo. Alcanza con el aro de foco.
- **"Ver todos los dibujos"** en la vista del mes: el resumen ya lleva a cada dibujo.
- **Botón "anterior" y clic en la tapa**: alcanza con la flecha de la derecha.
- **Hover que mueve los cuadernos del inicio**: resalta, no mueve.
- **Reglas de técnica**: papel o digital, con lo que cada uno quiera.
- **Pomodoro completo**: solo un timer de 10, 20 o 30 minutos, sin ciclos ni estadísticas.
- **Código por mail para entrar**: el correo incluido en Supabase solo llega a miembros de la organización. Por eso, usuario y contraseña con código de recuperación. **Cambió:** anotar el código resultó un punto flojo; las cuentas nuevas son con email y SMTP propio, y el código llega por mail para recuperar.
- **IA que revisa si el dibujo cumple la consigna**: la app la usan menores. Los términos de la API de Gemini no lo permiten y con Claude suma avisos, permiso de un adulto y resguardos sobre las fotos; se descartó. El intento está en el commit `ba74e1f`.
- **Textos con onda** ("lo hacemos juntos" y parecidos).

## Decidido

- Técnico es la primera categoría y la única con explicación.
- Los flyouts duran 250 ms al entrar y al salir.
- La última hoja de cada cuaderno es el resumen del mes, con todas las miniaturas.
- En el inicio, los cuadernos se arrastran y chocan. Nunca quedan inclinados, atravesados ni con lados sin dibujar. En touch, arrastrarlos no mueve la página.
- El banner va por encima de los cuadernos y el header fijo, por encima del banner.
- El header fijo está en el inicio. En el cuaderno, la cuenta es un ícono: el alto es para la página.
- "Apilar" es un botón circular, solo con ícono.
- Los comentarios salen por WhatsApp, sin exponer el teléfono ni el mail del dueño.
- La cuenta es opcional.
