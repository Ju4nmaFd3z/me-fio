// Modo claro u oscuro y letra grande. Se recuerdan en este navegador.
import { $, store } from './util.js';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = $('#pref-theme');
  if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => { m.content = theme === 'dark' ? '#131316' : '#ECEAE3'; });
}

function applyBig(on) {
  document.documentElement.classList.toggle('big', on);
  $('#pref-big')?.setAttribute('aria-pressed', String(on));
}

export function initPrefs() {
  // Sin elección guardada, se sigue el modo del sistema
  const saved = store.get('mefio-theme');
  const system = window.matchMedia?.('(prefers-color-scheme: dark)');
  applyTheme(saved === 'dark' || saved === 'light' ? saved : (system?.matches ? 'dark' : 'light'));
  system?.addEventListener?.('change', (e) => { if (!store.get('mefio-theme')) applyTheme(e.matches ? 'dark' : 'light'); });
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
