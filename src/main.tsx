import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './GENIUS_ATTENDANCE_CALCULATOR.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
