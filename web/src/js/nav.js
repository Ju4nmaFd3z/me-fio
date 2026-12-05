// Cabecera: borde al bajar y enlace activo según la sección visible
import { $, $$ } from './util.js';

export function initNav() {
  const head = $('#masthead');
  if (head) {
    const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  const links = $$('.mainnav a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      const a = byId.get(e.target.id);
      if (!a) return;
      a.setAttribute('aria-current', 'true');
      // En móvil, la fila de secciones se desliza para que se vea la activa
      const nav = a.parentElement;
      if (nav.scrollWidth > nav.clientWidth) {
        const n = nav.getBoundingClientRect();
        const r = a.getBoundingClientRect();
        if (r.left < n.left + 16 || r.right > n.right - 32) {
          const left = Math.max(0, nav.scrollLeft + r.left - n.left - 20);
          nav.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}
