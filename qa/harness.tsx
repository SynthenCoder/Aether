import {createRoot} from 'react-dom/client';
import Presentation from '/home/claude/NEPAL-DEMO/src/app/Presentation';
import {useStore} from '/home/claude/NEPAL-DEMO/src/app/store';
import '/home/claude/NEPAL-DEMO/src/styles/global.css';
import '/home/claude/NEPAL-DEMO/src/styles/interface.css';
import '/home/claude/NEPAL-DEMO/src/styles/identity.css';
(window as any).__store = useStore;
createRoot(document.getElementById('root')!).render(<Presentation />);
