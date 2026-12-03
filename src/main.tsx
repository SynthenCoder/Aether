import {createRoot} from 'react-dom/client';
import App from './app/App';
import './styles/global.css';
import './styles/interface.css';
import './styles/identity.css';
import {useStore} from './app/store';
import {loadQuality} from './app/quality';
useStore.getState().set({quality: loadQuality()});
createRoot(document.getElementById('root')!).render(<App />);
