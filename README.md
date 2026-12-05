<div align="center">

# ¿Me fío?

**Antes de decir sí, pregunta.**

App Android en **lectura fácil** que te ayuda a entender las cartas y los mensajes que te piden algo,<br>
te dice cómo comprobarlos por un canal oficial y te deja preguntar a una persona de apoyo que tú eliges.

**Nunca decide por ti.**

[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-2f6f4e.svg)](LICENSE)
[![Web](https://github.com/Ju4nmaFd3z/me-fio/actions/workflows/web.yml/badge.svg)](https://github.com/Ju4nmaFd3z/me-fio/actions/workflows/web.yml)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-1f5f8b.svg)](docs/04-accesibilidad.md)
[![Lectura fácil](https://img.shields.io/badge/lectura-f%C3%A1cil-c47a00.svg)](docs/04-accesibilidad.md)
[![Contribuciones bienvenidas](https://img.shields.io/badge/contribuciones-bienvenidas-8a2be2.svg)](CONTRIBUTING.md)

[Ver la web](https://mefio.vercel.app) · [Documentación](docs/README.md) · [Hoja de ruta](ROADMAP.md) · [Cómo colaborar](CONTRIBUTING.md) · [Ficha del prototipo (PDF)](docs/entregables/Ficha_prototipo_MeFio.pdf)

</div>

---

## Por qué existe

Muchas personas con discapacidad intelectual, personas mayores o con dificultades de lectura reciben cartas de la Administración, SMS del banco o mensajes que les piden **dinero, un código, sus datos o una firma**. Hay dos riesgos a la vez:

- **No entender una carta real** y perder una ayuda por no contestar a tiempo.
- **Caer en un engaño** porque el mensaje asusta y mete prisa.

Las herramientas antiestafas que existen dan por hecho que sabes leer bien y entiendes de tecnología. Casi ninguna está en lectura fácil ni en español. Y la respuesta habitual, que otra persona lea y decida, choca con la [Ley 8/2021](https://www.boe.es/eli/es/l/2021/06/02/8), que reconoce que cada persona decide por sí misma con los apoyos que necesite.

## Qué hace

Convierte el mensaje en una **tarjeta en lectura fácil**:

| Parte | Qué hace |
|---|---|
| 🟢🔶🛑 **Sello** | Forma, color y palabra: círculo verde «Parece seguro», rombo ámbar «Pregunta», octógono rojo «Para». Nunca depende solo del color. |
| 👤 **Quién, qué y cuándo** | Quién te escribe, qué te pide y hasta cuándo, con pictogramas. |
| ✅ **Pasos** | Pasos cortos que puedes ir marcando. |
| ⚖️ **Qué pasa si…** | Qué pasa si respondes y qué pasa si no. |
| ☎️ **Cómo comprobarlo** | Por un canal oficial: teléfono de tu tarjeta, sede electrónica, CSV u oficina. |
| 🤝 **Pregunto a mi apoyo** | Mandas la tarjeta a la persona que tú eliges y te contesta con un botón. |
| 🛡️ **Frases escudo** | Una frase a pantalla completa para enseñar si alguien te mete prisa. |

### Lo que nunca hace

Leer tus mensajes sin que tú los compartas · pagar, firmar o hacer trámites por ti · prometer que un mensaje es auténtico · decidir por ti · guardar tu DNI, tu banco o dónde estás.

## Estado

| Parte | Estado |
|---|---|
| Landing web con demo interactiva ([mefio.vercel.app](https://mefio.vercel.app)) | ✅ Publicada |
| Documentación: propuesta, investigación, diseño, accesibilidad | ✅ Publicada |
| App Android (Kotlin + Jetpack Compose) | 🚧 En desarrollo |
| Pruebas con usuarios reales y asociaciones | 📅 Previsto |

El proyecto se presenta públicamente en el **hackathon de accesibilidad e inclusión del CPIFP Alan Turing** (Málaga). Lo que viene después está en la [hoja de ruta](ROADMAP.md).

## Estructura

```
me-fio/
├── web/        Landing y demo interactiva (Vite, HTML + CSS + JS por módulos)
├── app/        App Android (Kotlin + Jetpack Compose)
├── docs/       Propuesta, investigación, diseño, accesibilidad y arquitectura
└── .github/    Plantillas de issues y PR, CI
```

## Arrancar la web

Necesitas Node 22 o superior.

```bash
cd web
npm install
npm run dev       # http://localhost:5173
npm run build     # genera web/dist
```

Cada push a `main` se publica en Vercel. Cada pull request se compila en GitHub Actions.

## Colaborar

Toda ayuda suma, y no hace falta programar:

- **Código**: web o app Android. Mira las [good first issues](https://github.com/Ju4nmaFd3z/me-fio/labels/good%20first%20issue).
- **Lectura fácil**: revisar textos para que se entiendan mejor.
- **Ejemplos de engaños**: contar patrones nuevos (siempre inventados, nunca datos reales).
- **Traducciones**: llevar la app a otros idiomas.
- **Probar**: si usas un lector de pantalla o letra grande, tu opinión vale mucho.

Empieza por la [guía de contribución](CONTRIBUTING.md). Todas las personas que participan siguen el [código de conducta](CODE_OF_CONDUCT.md).

## Equipo

Estudiantes de 2.º de DAM del CPIFP Alan Turing (Málaga):

- **Juanma Fernández** ([@Ju4nmaFd3z](https://github.com/Ju4nmaFd3z)): coordinación y desarrollo
- **Víctor Pagola** ([@Paagola](https://github.com/Paagola))
- **Marco Álvarez** ([@Maliketh4bc](https://github.com/Maliketh4bc))
- **Curro Portillo** ([@CurroPG](https://github.com/CurroPG))

## Licencia

[MIT](LICENSE). Puedes usarlo, adaptarlo y traducirlo libremente, también asociaciones, centros educativos y organismos públicos. Los mensajes y cartas de los ejemplos son inventados.

---

<details>
<summary><strong>🇬🇧 In English</strong></summary>

**¿Me fío?** ("Can I trust this?") is an open-source Android app (Kotlin + Jetpack Compose) that explains, in **Easy-to-Read Spanish**, letters and messages that ask you for something (money, a code, personal data, a signature). It shows how to verify them through an official channel and lets you ask a support person you choose. **It never decides for you.**

It is built for people with intellectual disabilities, older adults and anyone with low reading comprehension: the people most exposed to SMS and phishing scams and least served by existing security tools.

- **Live demo:** https://mefio.vercel.app
- **Status:** landing and docs are public; the Android app is in active development. See the [roadmap](ROADMAP.md).
- **Accessibility target:** WCAG 2.2 AA plus Spanish Easy-to-Read guidelines (UNE 153101 EX).
- **Contributing:** code, plain-language reviews, fictional scam examples, translations and testing are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
- **License:** MIT, so NGOs, disability associations, schools and public bodies can fork and adapt it.

Built by four 2nd-year app development students at CPIFP Alan Turing (Málaga, Spain) for the school's Accessibility & Inclusion Hackathon.

</details>
