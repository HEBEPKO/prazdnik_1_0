import './App.css';
import { initAuthState } from './state/auth.js';
import { initAdminAuthState } from './state/adminAuth.js';
import { initLayout } from './views/layout.js';
import { initRouter } from './views/router.js';

initAuthState();
initAdminAuthState();
const app = initLayout(document.getElementById('root'));
initRouter(app);

