// Frases escudo: mostrar a pantalla completa o copiar
import { $, $$ } from './util.js';

let opener = null;

function open(text, btn) {
  const fs = $('#fullscreen');
  opener = btn;
  $('#fullscreen-text').textContent = text;
  fs.hidden = false;
  requestAnimationFrame(() => fs.classList.add('is-open'));
  document.body.style.overflow = 'hidden';
  $('#fullscreen-close').focus();
}

function close() {
  const fs = $('#fullscreen');
  if (fs.hidden) return;
  fs.classList.remove('is-open');
  fs.hidden = true;
  document.body.style.overflow = '';
  opener?.focus();
}

async function copy(btn) {
  const text = btn.dataset.copy;
  const label = btn.querySelector('span');
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch { /* sin portapapeles */ }
  if (!ok) {
    const q = btn.closest('.phrase')?.querySelector('q');
    if (q) {
      const range = document.createRange(); range.selectNodeContents(q);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    }
  }
  label.textContent = ok ? 'Copiada' : 'Seleccionada';
  setTimeout(() => { label.textContent = 'Copiar'; }, 1800);
}

export function initShield() {
  const fs = $('#fullscreen');
  if (!fs) return;
  $$('[data-show]').forEach((b) => b.addEventListener('click', () => open(b.dataset.show, b)));
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => copy(b)));
  $('#fullscreen-close').addEventListener('click', close);
  fs.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { e.preventDefault(); $('#fullscreen-close').focus(); }
  });
}
