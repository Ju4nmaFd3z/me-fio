// La tarjeta de resultado tal como se ve en la app
import { $, el, icon } from './util.js';
import { STAMP_ICON } from './cases.js';
import { getCase, onCase } from './state.js';

function speak(c) {
  if (!('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const text = [
    `${c.verdict.word}. ${c.verdict.title}`,
    ...c.rows.map(([, k, v]) => `${k}: ${v}`),
    'Pasos:', ...c.steps,
  ].join('. ');
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-ES'; u.rate = 0.92;
  window.speechSynthesis.speak(u);
  return true;
}

function render(c) {
  const card = $('#card');
  if (!card) return;
  card.textContent = '';
  card.dataset.s = c.verdict.s;
  card.scrollTop = 0;

  const top = el('div', 'card__top');
  top.appendChild(icon(STAMP_ICON[c.verdict.s], '0 0 100 100'));
  const word = el('p', 'card__word', c.verdict.word);
  word.appendChild(el('small', null, c.verdict.title));
  top.appendChild(word);
  card.appendChild(top);

  if (c.plazo) {
    const plazo = el('p', 'card__plazo');
    plazo.append(icon('p-cita'), c.plazo);
    card.appendChild(plazo);
  }

  const rows = el('ul', 'card__rows');
  c.rows.forEach(([id, k, v]) => {
    const li = el('li');
    const txt = el('div');
    txt.append(el('p', 'card__k', k), el('p', 'card__v', v));
    li.append(icon(id), txt);
    rows.appendChild(li);
  });
  card.appendChild(rows);

  card.appendChild(el('p', 'card__h', 'Pasos'));
  const steps = el('ol', 'card__steps');
  const done = el('p', 'card__done');
  done.setAttribute('aria-live', 'polite');
  c.steps.forEach((s) => {
    const li = el('li');
    const label = el('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.addEventListener('change', () => {
      const all = [...steps.querySelectorAll('input')].every((i) => i.checked);
      done.textContent = all ? 'Hecho. Has seguido todos los pasos.' : '';
    });
    label.append(box, el('span', null, s));
    li.appendChild(label);
    steps.appendChild(li);
  });
  card.append(steps, done);

  card.appendChild(el('p', 'card__h', 'Qué puede pasar'));
  const out = el('ul', 'card__outcomes');
  c.outcomes.forEach(([s, t, d]) => {
    const li = el('li'); li.dataset.s = s;
    li.append(el('b', null, t), el('span', null, d));
    out.appendChild(li);
  });
  card.appendChild(out);

  const btns = el('div', 'card__btns');
  const listen = el('button', 'card__btn');
  listen.type = 'button';
  listen.append(icon('p-sonido'), 'Escuchar');
  listen.addEventListener('click', () => { if (!speak(c)) listen.lastChild.textContent = 'Tu navegador no puede leer en voz alta'; });
  const ask = el('a', 'card__btn card__btn--ink');
  ask.href = '#apoyo';
  ask.append(icon('p-apoyo'), 'Pregunto a mi apoyo');
  btns.append(listen, ask);
  card.appendChild(btns);

  const label = $('#phone-case');
  if (label) label.textContent = `Ejemplo: ${c.label}.`;
}

export function initPhone() {
  render(getCase());
  onCase(render);
}
