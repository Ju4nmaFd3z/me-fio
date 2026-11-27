// Pedir apoyo: la tarjeta viaja a la persona elegida y vuelve su respuesta
import { $, $$, el, icon, wait, reduceMotion, announce } from './util.js';
import { STAMP_ICON } from './cases.js';
import { getCase, onCase } from './state.js';

const REPLIES = {
  ok: 'Es seguro. Puedes seguir.',
  ask: 'Espera. Esta tarde lo miramos juntos.',
  stop: 'No lo hagas. Parece un engaño.',
};
const EMPTY = 'Lucía no ve nada hasta que tú le mandas la tarjeta.';
let run = 0;

function slip(c) {
  const s = el('div', 'slip');
  s.dataset.s = c.verdict.s;
  const t = el('div');
  t.append(el('b', null, c.verdict.word), el('span', null, `${c.label}: ${c.verdict.title}`));
  s.append(icon(STAMP_ICON[c.verdict.s], '0 0 100 100'), t);
  return s;
}

function reset() {
  run += 1;
  const relay = $('#relay');
  relay.classList.remove('is-sent');
  $('#slot-you').replaceChildren(slip(getCase()));
  const empty = el('p', 'relay__empty', EMPTY);
  $('#slot-lucia').replaceChildren(empty);
  $('#log-you').textContent = '';
  $('#answers').hidden = true;
  $$('.answer').forEach((b) => { b.disabled = false; b.setAttribute('aria-pressed', 'false'); });
  $('#relay-send').disabled = false;
}

async function send() {
  const id = run;
  const from = $('#slot-you .slip');
  const target = $('#slot-lucia');
  if (!from) return;
  $('#relay-send').disabled = true;

  const copy = slip(getCase());
  if (!reduceMotion() && from.animate) {
    const a = from.getBoundingClientRect();
    target.replaceChildren(copy);
    const b = copy.getBoundingClientRect();
    copy.animate([
      { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) rotate(-1deg)` },
      { transform: `translate(${(a.left - b.left) / 2}px, ${(a.top - b.top) / 2 - 40}px) rotate(3deg)`, offset: 0.55 },
      { transform: 'rotate(1deg)' },
    ], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' });
  } else {
    target.replaceChildren(copy);
  }
  $('#relay').classList.add('is-sent');
  from.style.opacity = '.45';
  $('#log-you').replaceChildren(el('p', 'reply reply--you', 'Enviado a Lucía.'));
  await wait(700);
  if (id !== run) return;
  $('#answers').hidden = false;
  announce('Lucía ha recibido la tarjeta. Elige qué le contesta.');
}

async function answer(btn) {
  const id = run;
  $$('.answer').forEach((b) => { b.disabled = true; b.setAttribute('aria-pressed', String(b === btn)); });
  const log = $('#log-you');
  const typing = el('span', 'typing');
  typing.setAttribute('aria-label', 'Lucía está escribiendo');
  typing.append(el('i'), el('i'), el('i'));
  log.replaceChildren(typing);
  await wait(900);
  if (id !== run) return;
  const r = el('p', 'reply is-new');
  r.append(el('b', null, 'Lucía: '), el('span', null, REPLIES[btn.dataset.s]));
  const me = el('p', 'reply reply--you is-new', 'Gracias. Ahora decido yo.');
  log.replaceChildren(r, me);
}

export function initRelay() {
  if (!$('#relay')) return;
  reset();
  $('#relay-send').addEventListener('click', send);
  $('#relay-reset').addEventListener('click', reset);
  $$('.answer').forEach((b) => b.addEventListener('click', () => answer(b)));
  onCase(reset);
}
