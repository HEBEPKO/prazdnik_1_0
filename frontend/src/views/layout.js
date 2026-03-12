import { adminAuthState, logoutAdmin } from '../state/adminAuth.js';
import { navigate } from './router.js';

let appShell = null;

export function initLayout(root) {
  root.innerHTML = '';

  const app = document.createElement('div');
  app.className = 'app-root';

  const header = document.createElement('header');
  header.className = 'app-header';
  header.id = 'app-header';

  const logo = document.createElement('div');
  logo.className = 'logo';
  const logoLink = document.createElement('a');
  logoLink.href = '#/';
  logoLink.textContent = 'Праздник-АРТ.by';
  logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/');
  });
  logo.appendChild(logoLink);

  const nav = document.createElement('nav');
  nav.className = 'nav';

  const linkHome = document.createElement('a');
  linkHome.href = '#/';
  linkHome.textContent = 'Квизы';
  linkHome.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/');
  });
  nav.appendChild(linkHome);

  const linkMy = document.createElement('a');
  linkMy.href = '#/my';
  linkMy.textContent = 'Мои записи';
  linkMy.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/my');
  });
  nav.appendChild(linkMy);

  const linkAdmin = document.createElement('a');
  linkAdmin.href = '#/admin/events';
  linkAdmin.textContent = 'Админка';
  linkAdmin.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/admin/events');
  });
  nav.appendChild(linkAdmin);

  const authActions = document.createElement('div');
  authActions.className = 'auth-actions';
  authActions.id = 'auth-actions';

  header.appendChild(logo);
  header.appendChild(nav);
  header.appendChild(authActions);

  const main = document.createElement('main');
  main.className = 'app-main';
  main.id = 'app-main';

  app.appendChild(header);
  app.appendChild(main);
  root.appendChild(app);

  appShell = { header, nav, main, authActions };
  renderHeader();

  return appShell;
}

export function renderHeader() {
  if (!appShell) return;
  const { authActions } = appShell;
  authActions.innerHTML = '';

  if (adminAuthState.admin) {
    const btnAdminLogout = document.createElement('button');
    btnAdminLogout.textContent = 'Admin: выход';
    btnAdminLogout.addEventListener('click', () => {
      logoutAdmin();
      renderHeader();
      navigate('/admin/login');
    });
    authActions.appendChild(btnAdminLogout);
  }
}

export function getMainContainer() {
  return appShell?.main || document.getElementById('app-main');
}
