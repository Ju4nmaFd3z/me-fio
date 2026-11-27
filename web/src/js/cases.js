// Ejemplos de la demo. Son inventados.
// Para añadir uno: copia un caso, cambia los textos y añade su opción en index.html (name="case").

export const CASES = {
  banco: {
    label: 'SMS del banco',
    kind: 'sms',
    from: 'BancoSeguro',
    meta: 'SMS · hoy, 9:41',
    initial: 'B',
    body: [
      'Su cuenta ha sido ', { t: 'BLOQUEADA', n: 1 }, ' por seguridad. Para desbloquearla, responda con el ',
      { t: 'código', n: 2 }, ' que recibirá ahora. Tiene ', { t: '30 minutos', n: 3 }, '.',
    ],
    finds: [
      { title: 'Te asusta', text: 'Dice que tu cuenta está bloqueada para que corras.' },
      { title: 'Te pide un código', text: 'Un banco nunca pide códigos por mensaje.' },
      { title: 'Te mete prisa', text: 'Un plazo tan corto es una señal típica de engaño.' },
    ],
    verdict: { s: 'stop', word: 'Para', sub: 'Parece un engaño', title: 'No respondas.' },
    verify: 'Llama al teléfono que sale detrás de tu tarjeta. No uses el número del SMS.',
    stamp: { bottom: '44px', left: '9%', rot: '-7deg' },
    rows: [
      ['p-quien', 'Quién dice ser', 'Tu banco.'],
      ['p-codigo', 'Qué te pide', 'Un código que llega a tu móvil.'],
      ['p-hacer', 'Qué hago', 'No respondas. Compruébalo con tu banco.'],
    ],
    plazo: null,
    steps: ['No respondas al SMS.', 'Llama al teléfono de tu tarjeta.', 'Borra el mensaje.'],
    outcomes: [
      ['stop', 'Si mandas el código', 'Otra persona puede entrar en tu cuenta y sacar tu dinero.'],
      ['ok', 'Si no respondes', 'No pasa nada malo. Tu cuenta sigue igual.'],
    ],
  },

  marta: {
    label: 'Mensaje de Marta',
    kind: 'chat',
    from: 'Marta',
    meta: 'Compañera de piso · hoy, 13:05',
    initial: 'M',
    body: [
      'Hola, soy ', { t: 'Marta', n: 1 }, '. ¿Me pasas ', { t: '20 €', n: 2 }, ' por ', { t: 'Bizum', n: 3 },
      ' para la compra? Te lo devuelvo el viernes.',
    ],
    finds: [
      { title: 'Es alguien que conoces', text: 'Marta está en tus contactos.' },
      { title: 'Te pide dinero', text: 'Antes de pagar, asegúrate.' },
      { title: 'Es un pago al momento', text: 'Un Bizum no se puede deshacer.' },
    ],
    verdict: { s: 'ask', word: 'Pregunta', sub: 'Antes de pagar', title: 'Te pide dinero.' },
    verify: 'Habla con Marta en persona o por teléfono antes de pagar.',
    stamp: { bottom: '48px', left: '16%', rot: '5deg' },
    rows: [
      ['p-quien', 'Quién dice ser', 'Marta, una persona que conoces.'],
      ['p-dinero', 'Qué te pide', '20 euros por Bizum.'],
      ['p-hacer', 'Qué hago', 'Si dudas, habla con ella o con tu apoyo.'],
    ],
    plazo: null,
    steps: ['Habla con Marta en casa o por teléfono.', 'Si dudas, pregunta a tu apoyo.', 'Paga solo si estás seguro.'],
    outcomes: [
      ['ask', 'Si haces el Bizum', 'Salen 20 euros de tu cuenta. Marta dice que te los devuelve el viernes.'],
      ['ok', 'Si esperas', 'No pasa nada. Puedes hablar con Marta en casa.'],
    ],
  },

  padron: {
    label: 'Carta del ayuntamiento',
    kind: 'letter',
    from: 'Ayuntamiento',
    dept: 'Atención a la Ciudadanía',
    meta: ['Expediente 2026/014532', 'Fecha 18/11/2026'],
    subject: 'Requerimiento de documentación',
    body: [
      'Para continuar con su solicitud de ayuda, ', { t: 'falta el certificado de empadronamiento', n: 1 },
      '. Debe entregarlo ', { t: 'antes del 10 de diciembre', n: 2 },
      ' en la oficina de atención o en la sede electrónica. ', { t: 'Este trámite es gratuito', n: 3 }, '.',
    ],
    sign: 'La jefa de servicio',
    csv: ['CSV: ', { t: '4QX7-K2LM-9PDA-7R2C', n: 4 }, '. Puede comprobar este documento en la sede electrónica.'],
    finds: [
      { title: 'Es un trámite', text: 'Te piden un papel para seguir con tu ayuda.' },
      { title: 'Tiene plazo', text: 'Hay que entregarlo antes del 10 de diciembre.' },
      { title: 'No pide dinero ni claves', text: 'Es gratis y no te pide contraseñas.' },
      { title: 'Tiene código de verificación', text: 'Con el CSV puedes comprobar la carta en la web oficial.' },
    ],
    verdict: { s: 'ok', word: 'Parece seguro', sub: 'No vemos peligro', title: 'Es un trámite con plazo.' },
    verify: 'Escribe el CSV en la sede electrónica del ayuntamiento o llama a la oficina.',
    stamp: { bottom: '158px', left: '22%', rot: '-5deg' },
    rows: [
      ['p-quien', 'Quién dice ser', 'Tu ayuntamiento.'],
      ['p-carta', 'Qué te pide', 'El certificado de empadronamiento.'],
      ['p-cita', 'Hasta cuándo', 'Antes del 10 de diciembre.'],
    ],
    plazo: 'Plazo: hasta el 10 de diciembre',
    steps: ['Comprueba la carta con el CSV.', 'Pide el certificado de empadronamiento.', 'Entrégalo y guarda el justificante.'],
    outcomes: [
      ['ok', 'Si lo entregas a tiempo', 'Tu solicitud sigue adelante.'],
      ['ask', 'Si se pasa el plazo', 'La solicitud se puede parar. Pide ayuda antes del 10 de diciembre.'],
    ],
  },
};

export const STAMP_ICON = { ok: 's-ok', ask: 's-ask', stop: 's-stop' };
