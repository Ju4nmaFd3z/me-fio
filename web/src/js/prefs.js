// Modo claro u oscuro y letra grande. Se recuerdan en este navegador.
import { $, store } from './util.js';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = $('#pref-theme');
  if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#131316' : '#ECEAE3';
}

function applyBig(on) {
  document.documentElement.classList.toggle('big', on);
  $('#pref-big')?.setAttribute('aria-pressed', String(on));
}

export function initPrefs() {
  applyTheme(store.get('mefio-theme') === 'dark' ? 'dark' : 'light');
  applyBig(store.get('mefio-big') === '1');
  $('#pref-theme')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next); store.set('mefio-theme', next);
  });
  $('#pref-big')?.addEventListener('click', () => {
    const next = !document.documentElement.classList.contains('big');
    applyBig(next); store.set('mefio-big', next ? '1' : '0');
  });
}
