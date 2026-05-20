import { adminAuthState, logoutAdmin } from '../state/adminAuth.js';
import { navigate } from './router.js';

let appShell = null;

export function initLayout(root) {
  root.className = 'body__wraper';
  root.innerHTML = '';

  const app = document.createElement('div');
  app.className = 'app-root';

  const header = document.createElement('header');
  header.className = 'app-header header';
  header.id = 'app-header';

  const containerHeader = document.createElement('div');
  containerHeader.className = 'container app header-container';

  const logoLink = document.createElement('a');
  logoLink.href = '#/';
  logoLink.className = 'logo header-logo';
  logoLink.textContent = 'Станция Праздник';
  logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/');
  });

  const nav = document.createElement('nav');
  nav.className = 'header__nav nav';

  const navList = document.createElement('ul');
  navList.className = 'header__nav-list nav__list list-reset';

  const navItemHome = document.createElement('li');
  navItemHome.className = 'header__nav-item nav__item';

  const linkHome = document.createElement('a');
  linkHome.href = '#/';
  linkHome.className = 'header__nav-link nav__link';
  linkHome.textContent = 'Квизы';
  linkHome.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/');
  });
  navItemHome.appendChild(linkHome);
  navList.appendChild(navItemHome);

  const navItemMy = document.createElement('li');
  navItemMy.className = 'header__nav-item nav__item';

  const linkMy = document.createElement('a');
  linkMy.href = '#/my';
  linkMy.className = 'header__nav-link nav__link';
  linkMy.textContent = 'Мои записи';
  linkMy.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/my');
  });
  navItemMy.appendChild(linkMy);
  navList.appendChild(navItemMy);

  const navItemAdmin = document.createElement('li');
  navItemAdmin.className = 'header__nav-item nav__item';

  const linkAdmin = document.createElement('a');
  linkAdmin.href = '#/admin/events';
  linkAdmin.className = 'header__nav-link nav__link';
  linkAdmin.textContent = 'Админка';
  linkAdmin.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/admin/events');
  });
  navItemAdmin.appendChild(linkAdmin);
  navList.appendChild(navItemAdmin);

  const btnBurger = document.createElement('button');
  btnBurger.className = 'header__burger burger nav__btn btn-reset';
  btnBurger.innerHTML = '<span class="burger__span"></span>';
  btnBurger.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
  

  const authActions = document.createElement('div');
  authActions.className = 'auth-actions';
  authActions.id = 'auth-actions';

  containerHeader.appendChild(logoLink);
  nav.appendChild(navList);
  containerHeader.appendChild(nav);
  containerHeader.appendChild(authActions);
  containerHeader.appendChild(btnBurger);
  header.appendChild(containerHeader);

  const main = document.createElement('main');
  main.className = 'app-main';
  main.id = 'app-main';

  const footer = document.createElement('footer');
  footer.className = 'app-footer';
  footer.id = 'app-footer';

  const containerFooter = document.createElement('div');
  containerFooter.className = 'container app footer-container';
  containerFooter.innerHTML = '<p>©Авторские права принадлежат Частному Предприятию "Станции Праздник", 2026. Все права защищены.</p>';
  
  footer.appendChild(containerFooter);

  app.appendChild(header);
  app.appendChild(main);
  app.appendChild(footer);
  root.appendChild(app);

  appShell = { header, nav, main, authActions };
  renderHeader();

  const headerHeight = header.clientHeight;
  document.querySelector(':root').style.setProperty('--headerHeight', `${headerHeight}px`);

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
