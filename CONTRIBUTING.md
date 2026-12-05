# Cómo colaborar

Gracias por querer ayudar a ¿Me fío?. El proyecto es para personas que lo tienen más difícil con la lectura y con la tecnología, así que **cada aportación se mide por una pregunta: ¿lo entiende mejor quien lo va a usar?**

> 🇬🇧 English speakers are welcome. Issues and pull requests can be in English or Spanish; the app's user-facing text is in Easy-to-Read Spanish.

## Formas de ayudar

| Quiero… | Qué hacer |
|---|---|
| Programar | Elige una [good first issue](https://github.com/Ju4nmaFd3z/me-fio/labels/good%20first%20issue) y comenta que te la quedas. |
| Mejorar un texto | Abre una issue con la plantilla **Lectura fácil**. |
| Contar un tipo de engaño | Abre una issue con la plantilla **Ejemplo de engaño**. |
| Avisar de un fallo | Abre una issue con la plantilla **Fallo**. |
| Proponer una idea | Abre una issue con la plantilla **Propuesta**. |
| Traducir | Abre una issue con el idioma y te ayudamos a empezar. |

## Reglas que no se rompen

Estas reglas vienen de la [propuesta](docs/01-propuesta.md) y ningún cambio puede saltárselas:

1. La app **no lee mensajes** si la persona no los comparte.
2. La app **no paga, no firma y no hace trámites** por nadie.
3. La app **no promete** que un mensaje sea auténtico. Siempre manda a un canal oficial.
4. La app **no decide** por la persona.
5. **Nunca datos reales** en ejemplos, capturas o tests: ni teléfonos, ni nombres, ni DNI, ni cuentas. Todo se inventa.
6. **Nada depende solo del color**: cada estado lleva forma y palabra.

## Lectura fácil

Si tu cambio toca un texto que ve la persona usuaria:

- Frases cortas, una idea por frase.
- Presente y segunda persona: «Te piden dinero», no «Se le solicita un abono».
- Sin tecnicismos ni siglas sin explicar.
- Números en cifra: «3 días», no «tres días».
- Verbos de acción en los botones: «Pregunto a mi apoyo», «Llamo al banco».

Más detalle en [docs/04-accesibilidad.md](docs/04-accesibilidad.md) y en la [guía de lectura fácil](docs/07-lectura-facil.md).

## Preparar el entorno

### Web

```bash
cd web
npm install
npm run dev
```

Antes de abrir el PR, comprueba que `npm run build` funciona y revisa tu cambio con teclado, con letra grande y a 320 px de ancho.

### App Android

Necesitas Android Studio con JDK 17. Las instrucciones estarán en [app/README.md](app/README.md) en cuanto se suba el proyecto base.

## Flujo de trabajo

1. Haz un fork y crea una rama desde `main`: `feat/frases-escudo`, `fix/contraste-sello`, `docs/guia-traduccion`…
2. Haz commits pequeños. Usamos mensajes **en inglés, cortos y en minúscula**: `add shield phrases screen`, `fix stamp contrast in dark mode`.
3. Abre el pull request contra `main` y rellena la plantilla, incluida la lista de accesibilidad.
4. Alguien del equipo lo revisa. Si hay cambios, los hablamos en el propio PR.

## Accesibilidad mínima de cada PR

- [ ] Se puede usar entero con teclado (web) o con TalkBack (app).
- [ ] El foco se ve.
- [ ] El contraste del texto es de 4,5:1 o más, en modo claro y oscuro.
- [ ] Los objetivos táctiles miden al menos 44 × 44 px (48 dp en Android).
- [ ] Funciona con letra grande y sin scroll horizontal.
- [ ] Respeta `prefers-reduced-motion` o la opción de quitar animaciones.

## Código de conducta

Al participar aceptas el [código de conducta](CODE_OF_CONDUCT.md). Trata a todo el mundo como te gustaría que trataran a la persona que más quieres.

## Licencia

Lo que aportes se publica con la [licencia MIT](LICENSE) del proyecto.
