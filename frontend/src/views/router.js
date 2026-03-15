import { renderHome } from './viewHome.js';
import { renderEventDetail } from './viewEventDetail.js';
import { renderMyRegistrations } from './viewMyRegistrations.js';
import { renderTicket } from './viewTicket.js';
import { renderAdminLogin } from './viewAdminLogin.js';
import { renderAdminEvents } from './viewAdminEvents.js';
import { renderAdminEventForm } from './viewAdminEventForm.js';
import { renderAdminRegistrations } from './viewAdminRegistrations.js';

let appShellRef = null;

export function initRouter(appShell) {
  appShellRef = appShell;
  window.addEventListener('hashchange', () => route(window.location.hash));
  route(window.location.hash || '#/');
}

export function navigate(path) {
  const hash = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : '/' + path}`;
  if (window.location.hash === hash) {
    route(hash);
  } else {
    window.location.hash = hash;
  }
}

function route(hash) {
  const main = appShellRef.main;
  const path = hash.replace(/^#/, '') || '/';

  if (path === '/' || path === '') {
    renderHome(main);
    return;
  }

  if (path.startsWith('/event/')) {
    const id = path.split('/')[2];
    renderEventDetail(main, id);
    return;
  }

  if (path === '/my') {
    renderMyRegistrations(main);
    return;
  }

  if (path.startsWith('/ticket/')) {
    const ticketId = path.split('/')[2];
    if (ticketId) {
      renderTicket(main, ticketId);
      return;
    }
  }

  if (path === '/admin/login') {
    renderAdminLogin(main);
    return;
  }

  if (path === '/admin/events') {
    renderAdminEvents(main);
    return;
  }

  if (path === '/admin/events/new') {
    renderAdminEventForm(main, null);
    return;
  }

  if (path.startsWith('/admin/events/') && path.endsWith('/edit')) {
    const id = path.split('/')[3];
    renderAdminEventForm(main, id);
    return;
  }

  if (path.startsWith('/admin/events/') && path.endsWith('/registrations')) {
    const id = path.split('/')[3];
    renderAdminRegistrations(main, id);
    return;
  }

  main.innerHTML = '<p>Страница не найдена</p>';
}

