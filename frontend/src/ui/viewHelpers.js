import QRCode from 'qrcode';
import { adminAuthState } from '../state/adminAuth.js';

export function showLoading(main, message = 'Загрузка...') {
  main.innerHTML = `<p>${message}</p>`;
}

export function showError(main, message) {
  main.innerHTML = `<p style="color:red">${message}</p>`;
}

export function setMainContent(main, element) {
  main.innerHTML = '';
  main.appendChild(element);
}

export function requireAdmin() {
  if (!adminAuthState.token) {
    window.location.hash = '#/admin/login';
    return false;
  }
  return true;
}

export function buildTicketUrl(ticketId) {
  return `${window.location.origin}${window.location.pathname || ''}#/ticket/${ticketId}`;
}

export function renderTicketQr(container, ticketId, { width = 120, showOpenButton = false, onOpen } = {}) {
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  QRCode.toCanvas(canvas, buildTicketUrl(ticketId), { width, margin: 2 }, () => {});

  if (showOpenButton && onOpen) {
    const openBtn = document.createElement('button');
    openBtn.textContent = 'Открыть билет';
    openBtn.type = 'button';
    openBtn.style.marginTop = '0.5rem';
    openBtn.addEventListener('click', onOpen);
    container.appendChild(openBtn);
  }
}
