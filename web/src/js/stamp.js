import { el, icon } from './util.js';
import { STAMP_ICON } from './cases.js';

// Construye un sello de goma: marco con textura, figura y palabra
export function buildStamp(node, { s, word, sub }) {
  node.className = `stamp stamp--${s}`;
  node.textContent = '';
  node.appendChild(el('span', 'stamp__frame'));
  const figure = icon(STAMP_ICON[s], '0 0 100 100');
  figure.classList.add('stamp__icon');
  node.appendChild(figure);
  const text = el('span', 'stamp__word', word);
  text.appendChild(el('small', null, sub));
  node.appendChild(text);
  return node;
}
