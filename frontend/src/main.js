import './css/normalize.css'
import './App.css';
import { initAdminAuthState, logoutAdmin } from './state/adminAuth.js';
import { initLayout, renderHeader } from './views/layout.js';
import { initRouter, navigate } from './views/router.js';
import { showToast } from './ui/toast.js';

initAdminAuthState();
const app = initLayout(document.getElementById('root'));
initRouter(app);

window.addEventListener('auth:unauthorized', () => {
  logoutAdmin();
  renderHeader();
  showToast('Сессия истекла. Войдите снова.');
  navigate('/admin/login');
});

