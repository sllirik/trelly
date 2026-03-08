import { createRoot } from 'react-dom/client'
import './index.css'
import { MainPage } from './ui/MainPage';
// import App from './App.tsx'

const rootEl = document.getElementById('root')!;
const reactRoot = createRoot(rootEl);

reactRoot.render( <MainPage /> )


