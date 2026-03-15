import { getRegistrationsByPhone } from '../services/events.js';
import { navigate } from './router.js';
import QRCode from 'qrcode';

export async function renderMyRegistrations(main) {
  const container = document.createElement('div');
  const h1 = document.createElement('h1');
  h1.textContent = 'Мои записи';
  container.appendChild(h1);

  const p = document.createElement('p');
  p.textContent = 'Введите номер телефона, чтобы увидеть свои регистрации:';
  container.appendChild(p);

  const form = document.createElement('form');
  form.innerHTML = `
    <input type="tel" name="phoneNumber" placeholder="+375291234567" required style="padding:0.5rem;margin-right:0.5rem" />
    <button type="submit">Показать</button>
  `;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const phone = form.phoneNumber.value.trim();
    if (!phone) return;
    try {
      const regs = await getRegistrationsByPhone(phone);
      const listEl = document.getElementById('my-regs-list');
      listEl.innerHTML = '';
      if (!regs.length) {
        listEl.innerHTML = '<p>Записей не найдено.</p>';
        return;
      }
      regs.forEach((r) => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.style.marginBottom = '1rem';
        const qrCanvas = document.createElement('canvas');
        qrCanvas.width = 150;
        qrCanvas.height = 150;
        card.innerHTML = `
          <div class="event-card-content">
            <div class="event-card-title">${r.eventTitle}</div>
            <div class="event-card-meta">${new Date(r.eventDateTime).toLocaleString('ru-RU')}</div>
            <div class="event-card-meta">Команда: ${r.teamSize} чел. • ${r.participantName}</div>
            <div style="margin-top:0.5rem" id="qr-${r.id}"></div>
          </div>
        `;
        const qrContainer = card.querySelector(`#qr-${r.id}`);
        if (qrContainer) {
          const canvas = document.createElement('canvas');
          qrContainer.appendChild(canvas);
          const ticketUrl = `${window.location.origin}${window.location.pathname || ''}#/ticket/${r.ticketId}`;
          QRCode.toCanvas(canvas, ticketUrl, { width: 120, margin: 2 }, () => {});
          const openBtn = document.createElement('button');
          openBtn.textContent = 'Открыть билет';
          openBtn.type = 'button';
          openBtn.style.marginTop = '0.5rem';
          openBtn.addEventListener('click', () => navigate(`/ticket/${r.ticketId}`));
          qrContainer.appendChild(openBtn);
        }
        listEl.appendChild(card);
      });
    } catch (err) {
      const listEl = document.getElementById('my-regs-list');
      listEl.innerHTML = `<p style="color:red">${err.message}</p>`;
    }
  });
  container.appendChild(form);

  const listDiv = document.createElement('div');
  listDiv.id = 'my-regs-list';
  listDiv.style.marginTop = '1rem';
  container.appendChild(listDiv);

  main.innerHTML = '';
  main.appendChild(container);
}
