import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Slides } from './Slides.tsx';
import './estilo.css';

// O site só tem a apresentação: qualquer endereço leva para /slide/ (mantendo o #número do slide).
if (!/\/slide\/?$/.test(location.pathname)) location.replace(`${import.meta.env.BASE_URL}slide/${location.hash}`);
else createRoot(document.getElementById('root')!).render(<StrictMode><Slides /></StrictMode>);
