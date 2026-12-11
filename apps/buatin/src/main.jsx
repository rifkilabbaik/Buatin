import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './fontLokal.js';
import '@bersama/tema.css';
import './gayaAplikasi.css';
import Aplikasi from './Aplikasi.jsx';

registerSW({ immediate: true });

createRoot(document.getElementById('akar')).render(
  <StrictMode>
    <Aplikasi />
  </StrictMode>,
);
