// La mesa: el papel, el rotulador, las notas al margen y el sello
import { $, $$, el, wait, reduceMotion, announce } from './util.js';
import { buildStamp } from './stamp.js';
import { getCase, setCase } from './state.js';

let run = 0; // evita que dos análisis se pisen

function inline(parent, parts) {
  parts.forEach((part) => {
    if (typeof part === 'string') { parent.append(part); return; }
    const mark = el('mark', 'hl', part.t);
    mark.dataset.n = part.n;
    const n = el('span', 'hl__n', String(part.n));
    n.setAttribute('aria-hidden', 'true');
    mark.appendChild(n);
    parent.appendChild(mark);
  });
}

function renderDoc(c) {
  const doc = $('#doc');
  doc.textContent = '';
  doc.dataset.kind = c.kind;

  if (c.kind === 'letter') {
    const head = el('header', 'doc__letterhead');
    const org = el('div', 'doc__org');
    const crest = el('span', 'doc__crest');
    crest.setAttribute('aria-hidden', 'true');
    const name = el('div');
    const b = el('b', null, c.from); b.id = 'doc-title';
    name.append(b, el('small', null, c.dept));
    org.append(crest, name);
    const meta = el('p', 'doc__meta');
    c.meta.forEach((line, i) => { if (i) meta.appendChild(el('br')); meta.append(line); });
    head.append(org, meta);
    const subject = el('p', 'doc__subject', `Asunto: ${c.subject}`);
    const body = el('div', 'doc__body');
    const p = el('p'); inline(p, c.body); body.appendChild(p);
    const sign = el('p', 'doc__sign', c.sign);
    const csv = el('p', 'doc__csv'); inline(csv, c.csv);
    doc.append(head, subject, body, sign, csv);
  } else {
    doc.appendChild(el('p', 'doc__kind', c.kind === 'sms' ? 'Mensaje de texto' : 'WhatsApp'));
    const from = el('div', 'doc__from');
    const av = el('span', 'doc__av', c.initial); av.setAttribute('aria-hidden', 'true');
    const who = el('div');
    const b = el('b', null, c.from); b.id = 'doc-title';
    who.append(b, el('small', null, c.meta));
    from.append(av, who);
    const bubble = el('p', 'doc__bubble'); inline(bubble, c.body);
    doc.append(from, bubble);
  }
}

function reset() {
  run += 1;
  const c = getCase();
  renderDoc(c);
  const stamp = $('#stamp');
  stamp.hidden = true; stamp.className = 'stamp'; stamp.textContent = '';
  $('#notes').textContent = '';
  $('.verdict', $('.desk__notes'))?.remove();
  $('#notes-empty').hidden = false;
  $('#run').disabled = false;
  $('#desk-hint').textContent = 'Pulsa el botón y mira el papel.';
}

function addNote(find, n, animate) {
  const li = el('li', `note${animate ? ' is-new' : ''}`);
  const num = el('span', 'note__n', String(n)); num.setAttribute('aria-hidden', 'true');
  const txt = el('div');
  txt.append(el('b', null, find.title), el('span', null, find.text));
  li.append(num, txt);
  $('#notes').appendChild(li);
}

function addVerdict(c, animate) {
  const v = el('div', `verdict${animate ? ' is-new' : ''}`);
  v.dataset.s = c.verdict.s;
  const title = el('p', 'verdict__title');
  title.append(el('span', null, `${c.verdict.word}.`), ` ${c.verdict.title}`);
  const check = el('p', 'verdict__check');
  check.append(el('b', null, 'Cómo comprobarlo. '), c.verify);
  const link = el('a', 'verdict__link', 'Ver la tarjeta en el móvil');
  link.href = '#movil';
  v.append(title, check, link);
  $('.desk__notes').appendChild(v);
}

function slam(c, animate) {
  const stamp = buildStamp($('#stamp'), c.verdict);
  stamp.style.setProperty('--bottom', c.stamp.bottom);
  stamp.style.setProperty('--left', c.stamp.left);
  stamp.style.setProperty('--rot', c.stamp.rot);
  stamp.hidden = false;
  if (animate) {
    stamp.classList.add('is-slammed');
    const doc = $('#doc');
    doc.classList.remove('is-thump'); void doc.offsetWidth; doc.classList.add('is-thump');
  }
}

export async function analyze() {
  reset();
  const id = run;
  const c = getCase();
  const animate = !reduceMotion();
  $('#run').disabled = true;
  $('#notes-empty').hidden = true;
  $('#desk-hint').textContent = 'Leyendo…';

  const marks = $$('#doc .hl');
  for (let i = 0; i < c.finds.length; i += 1) {
    await wait(i ? 650 : 250);
    if (id !== run) return;
    marks.find((m) => Number(m.dataset.n) === i + 1)?.classList.add('is-on');
    addNote(c.finds[i], i + 1, animate);
  }
  await wait(700);
  if (id !== run) return;
  slam(c, animate);
  addVerdict(c, animate);
  $('#run').disabled = false;
  $('#desk-hint').textContent = 'Elige otro papel o vuelve a probar.';
  announce(`${c.verdict.word}. ${c.verdict.title} ${c.verify}`);
}

export function initDesk() {
  if (!$('#doc')) return;
  reset();
  $$('input[name="case"]').forEach((input) => {
    input.addEventListener('change', () => { if (input.checked) { setCase(input.value); reset(); } });
  });
  $('#run').addEventListener('click', analyze);

  // Una sola vez: cuando la mesa entra en pantalla, la app lee el SMS sola
  const desk = $('#mesa');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    setTimeout(() => { if (!$('#notes').children.length) analyze(); }, reduceMotion() ? 0 : 700);
  }, { threshold: 0.45 });
  io.observe(desk);
}
