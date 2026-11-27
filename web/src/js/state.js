// Caso elegido en la mesa. Los demás módulos escuchan el cambio.
import { CASES } from './cases.js';

let current = 'banco';
const listeners = new Set();

export const getCase = () => ({ key: current, ...CASES[current] });
export function setCase(key) {
  if (!CASES[key] || key === current) return;
  current = key;
  listeners.forEach((fn) => fn(getCase()));
}
export const onCase = (fn) => { listeners.add(fn); };
