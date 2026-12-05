import '@fontsource-variable/atkinson-hyperlegible-next/wght.css';
import '@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css';
import '@fontsource/atkinson-hyperlegible-mono/latin-400.css';
import '@fontsource/atkinson-hyperlegible-mono/latin-500.css';
import './styles/index.css';
import { initPrefs } from './js/prefs.js';
import { initNav } from './js/nav.js';
import { initDesk } from './js/desk.js';
import { initPhone } from './js/phone.js';
import { initRelay } from './js/relay.js';
import { initShield } from './js/shield.js';

initPrefs();
initNav();
initDesk();
initPhone();
initRelay();
initShield();
