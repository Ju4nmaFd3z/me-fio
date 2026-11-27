# Diseño de la landing

## Concepto: la mesa

La web no imita una startup. Imita lo que pasa de verdad: un papel encima de la mesa que alguien lee con un **rotulador**, anota en el **margen con boli azul** y al final le pone un **sello de goma**. Todo lo que se ve sale de ese mundo:

- **Carta con CSV**: el código seguro de verificación de las cartas oficiales españolas. Sirve para enseñar la función «comprobar por canal oficial».
- **Rotulador amarillo** que marca las frases importantes, con un número que enlaza con la nota del margen.
- **Notas en boli azul** con lo que ha visto la app.
- **Sello con textura de tinta** (filtro SVG) sobre el marco y la figura. La palabra queda nítida para que se lea.
- **Notas al pie** de verdad en el texto de «Por qué la hacemos», en vez de cifras gigantes.
- **Formulario impreso** con casillas para «Lo que hace / Lo que nunca hace».
- **Bloque de firmas** para el equipo.

Solo hay un movimiento automático: la primera lectura de la mesa cuando entra en pantalla. Todo lo demás se mueve porque tú pulsas algo. Con «reducir movimiento» se muestra el resultado final al momento.

## Colores

| Token | Claro | Uso |
|---|---|---|
| `--bg` | `#ECEAE3` | Mesa (gris papel, no crema) |
| `--sheet` | `#FBFAF6` | Hoja |
| `--ink` | `#18171C` | Texto |
| `--pen` | `#2335A8` | Boli azul, enlaces, foco |
| `--marker` | `#FFE36E` | Rotulador |
| `--ok` | `#11704A` | Sello «Parece seguro» |
| `--ask` | `#865500` | Sello «Pregunta» |
| `--stop` | `#B3261E` | Sello «Para» |

Todos los textos pasan AA. El modo oscuro redefine los mismos tokens; el claro es el predeterminado.

## Tipografía

**Atkinson Hyperlegible Next** (texto y titulares) y **Atkinson Hyperlegible Mono** (el texto de cartas y SMS). La diseñó el Braille Institute para personas con baja visión: distingue bien letras parecidas como I, l y 1.

## Referencias

- Señalética de seguridad ISO 7010 y la señal de STOP: la forma comunica antes que el color.
- Documentos de la Administración española: membrete, expediente, asunto, CSV.
- Guías de lectura fácil de Plena inclusión: una idea por frase, verbos en presente, pictogramas.
- Estudios editoriales que trabajan con objetos reales en vez de tarjetas genéricas (Pentagram, Koto, Studio Dumbar).

## Qué evitamos a propósito

Botones píldora, degradados, tarjetas iguales con sombra, rejillas de puntos, iconos numerados que no son una secuencia, etiquetas en mayúsculas encima de cada título y animaciones de entrada en cada sección.
