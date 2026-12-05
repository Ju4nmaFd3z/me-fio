# Accesibilidad

Objetivo: **WCAG 2.2 nivel AA** y criterios de **lectura fácil**.

- **Contraste**: texto ≥ 4,5:1 en modo claro y oscuro.
- **Modo oscuro**: sigue el ajuste del sistema hasta que la persona elige otro con el botón.
- **No depender del color**: cada sello tiene forma (círculo, rombo, octógono) y palabra.
- **Teclado**: todo funciona con teclado. Enlace «Saltar al contenido». Foco visible.
- **Lectores de pantalla**: región `aria-live` que anuncia el resultado de la mesa, `aria-pressed` en botones de estado, diálogo modal con foco atrapado y Escape para cerrar.
- **Movimiento**: `prefers-reduced-motion` quita animaciones y esperas.
- **Letra grande**: botón en la cabecera que sube el texto un 19 %. Se recuerda en el navegador.
- **Escuchar**: la tarjeta del móvil se puede leer en voz alta (`speechSynthesis`, es-ES).
- **Objetivos táctiles**: botones de al menos 44 × 44 px.
- **Sin scroll horizontal** a 320 px de ancho.
- **Lenguaje**: frases cortas, en presente, segunda persona, sin tecnicismos.
- **Navegación en móvil**: las secciones se muestran en una fila que se desliza bajo la cabecera, con objetivos de 44 px.
- **Revisión automática**: axe-core sin errores (WCAG 2.2 AA y buenas prácticas) en escritorio, móvil, 320 px, modo oscuro y letra grande.
