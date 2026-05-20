import { adminAuthState, logoutAdmin } from '../state/adminAuth.js';
import { navigate } from './router.js';

let appShell = null;

function createNavLink(path, label) {
  const li = document.createElement('li');
  li.className = 'header__nav-item nav__item';

  const link = document.createElement('a');
  link.href = path === '/' ? '#/' : `#${path}`;
  link.className = 'header__nav-link nav__link';
  link.textContent = label;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navigate(path);
  });

  li.appendChild(link);
  return li;
}

export function initLayout(root) {
  root.className = 'body__wraper';
  root.innerHTML = '';

  const app = document.createElement('div');
  app.className = 'app-root';

  const header = document.createElement('header');
  header.className = 'app-header header';
  header.id = 'app-header';

  const containerHeader = document.createElement('div');
  containerHeader.className = 'container app-bar header__container';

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
  navList.appendChild(createNavLink('/', 'Квизы'));
  navList.appendChild(createNavLink('/my', 'Мои записи'));
  navList.appendChild(createNavLink('/admin/events', 'Админка'));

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
  containerFooter.className = 'container footer-container';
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
