# ¿Me fío?

**Antes de decir sí, pregunta.**

[Ver la web](https://mefio.vercel.app) · [Código en GitHub](https://github.com/Ju4nmaFd3z/me-fio) · [Ficha del prototipo (PDF)](docs/entregables/Ficha_prototipo_MeFio.pdf) · [Documentación](docs/README.md)

App Android en lectura fácil que explica las cartas y los mensajes que te piden algo (dinero, un código, tus datos, una firma), te dice cómo comprobarlos por un canal oficial y te deja preguntar a una persona de apoyo que tú eliges. **Nunca decide por ti.**

Proyecto del CPIFP Alan Turing (Málaga) para el hackathon de accesibilidad e inclusión del 3 de diciembre, Día Internacional de las Personas con Discapacidad.

**Equipo (2.º DAM):** Juanma Fernández, Víctor Pagola, Marco Álvarez y Curro Portillo.

## Estructura

```
me-fio/
├── web/        Landing del proyecto (Vite, HTML + CSS + JS por módulos)
├── app/        App Android (Kotlin + Jetpack Compose) — en preparación
└── docs/       Documentación del proyecto
    ├── entregables/   Ficha del prototipo (PDF de entrega)
    └── anexos/        Informe comparativo de Víctor (PDF)
```

## Arrancar la web

```bash
cd web
npm install
npm run dev       # http://localhost:5173
npm run build     # genera web/dist, lista para Vercel o cualquier hosting estático
```

Desplegada en Vercel desde `main` (carpeta raíz `web`, framework Vite): **https://mefio.vercel.app**. Cada push a `main` publica una versión nueva.

## Documentación

Empieza por [docs/README.md](docs/README.md).

## Licencia

[MIT](LICENSE). Los mensajes y cartas de los ejemplos son inventados.
