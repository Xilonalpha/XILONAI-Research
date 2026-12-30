import {createRoot} from 'react-dom/client';
import App from './components/InternationalPortal.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

if(import.meta.env.PROD && 'serviceWorker' in navigator){
 window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline indisponibil:',e))});
}
