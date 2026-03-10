import { authState, logoutUser } from '../state/auth.js';
import { adminAuthState, logoutAdmin } from '../state/adminAuth.js';
import { openAuthModal } from '../ui/authModal.js';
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

  const linkProfile = document.createElement('a');
  linkProfile.href = '#/profile';
  linkProfile.textContent = 'Мои записи';
  linkProfile.id = 'nav-profile';
  nav.appendChild(linkProfile);
  linkProfile.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/profile');
  });

  const linkAdmin = document.createElement('a');
  linkAdmin.href = '#/admin/events';
  linkAdmin.textContent = 'Админка';
  linkAdmin.id = 'nav-admin';
  nav.appendChild(linkAdmin);
  linkAdmin.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/admin/events');
  });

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
  renderHeader(appShell);

  return appShell;
}

export function renderHeader() {
  if (!appShell) return;
  const { authActions, nav } = appShell;
  authActions.innerHTML = '';

  const profileLink = nav.querySelector('#nav-profile');
  if (profileLink) profileLink.style.display = authState.user ? 'inline' : 'none';

  const adminLink = nav.querySelector('#nav-admin');
  if (adminLink) adminLink.style.display = adminAuthState.admin ? 'inline' : 'inline';

  if (authState.user) {
    const span = document.createElement('span');
    span.className = 'user-label';
    span.textContent = authState.user.phoneNumber;
    authActions.appendChild(span);

    const btnLogout = document.createElement('button');
    btnLogout.textContent = 'Выход';
    btnLogout.addEventListener('click', () => {
      logoutUser();
      renderHeader();
      navigate('/');
    });
    authActions.appendChild(btnLogout);
  } else {
    const btnLogin = document.createElement('button');
    btnLogin.textContent = 'Войти';
    btnLogin.addEventListener('click', () => openAuthModal(appShell));
    authActions.appendChild(btnLogin);
  }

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

