import './App.css';
import { initAdminAuthState } from './state/adminAuth.js';
import { initLayout } from './views/layout.js';
import { initRouter } from './views/router.js';

initAdminAuthState();
const app = initLayout(document.getElementById('root'));
initRouter(app);

