# Arquitectura de la web

Vite sin framework. HTML semántico, CSS por secciones y JavaScript en módulos ES.

```
web/
├── index.html            Estructura y sprite SVG (pictogramas, sellos, filtro de tinta)
├── public/favicon.svg
├── vite.config.js
└── src/
    ├── main.js           Importa las fuentes y los estilos e inicia cada módulo
    ├── styles/
    │   ├── index.css     Importa el resto en orden
    │   ├── tokens.css    Colores, sombras, modo oscuro, letra grande
    │   ├── base.css      Tipografía, contenedor, secciones, reducir movimiento
    │   ├── components.css Botones, hoja, sello
    │   ├── masthead.css  hero.css  phone.css  stamps.css  relay.css
    │   └── form.css  shield.css  essay.css  signoff.css  open.css  footer.css
    └── js/
        ├── util.js       $, $$, el(), icon(), wait(), store, announce()
        ├── cases.js      Los ejemplos (datos)
        ├── state.js      Caso elegido y aviso de cambios
        ├── stamp.js      Construye un sello
        ├── desk.js       La mesa: rotulador, notas y sello
        ├── phone.js      La tarjeta del móvil
        ├── relay.js      Pedir apoyo a Lucía
        ├── shield.js     Frases escudo
        ├── prefs.js      Tema y letra grande
        └── nav.js        Cabecera y enlace activo
```

## Cómo añadir un ejemplo

1. En `src/js/cases.js`, copia un caso y cambia los textos. Las partes marcadas del texto van como `{ t: 'texto', n: 1 }`; `n` enlaza con la posición en `finds`.
2. Elige `kind`: `'sms'`, `'chat'` o `'letter'`.
3. Coloca el sello con `stamp: { bottom, left, rot }` en una zona libre del papel.
4. En `index.html`, añade su opción en la pila (`<input type="radio" name="case" value="tu-clave">`).

La mesa, el móvil y el bloque de apoyo se actualizan solos.

## Despliegue

`npm run build` genera `dist/` con rutas relativas (`base: './'`). Funciona en Vercel, Netlify, GitHub Pages o abriendo un servidor estático.

## Fuentes, redes y buscadores

- Las fuentes (Atkinson Hyperlegible Next y Mono) se sirven desde la propia web con Fontsource. No se pide nada a Google: ninguna visita sale hacia terceros.
- `public/og.png` es la imagen que se ve al compartir el enlace (1200 × 630).
- `public/site.webmanifest`, `apple-touch-icon.png` e `icon-*.png` permiten añadir la web a la pantalla de inicio.
- `public/robots.txt` y `public/sitemap.xml` ayudan a los buscadores. En el `<head>` hay datos estructurados de tipo `SoftwareApplication`.
