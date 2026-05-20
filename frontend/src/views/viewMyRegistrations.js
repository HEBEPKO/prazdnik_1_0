import { getRegistrationsByPhone } from '../services/events.js';
import { navigate } from './router.js';
import { formatEventDateTime } from '../ui/formaterData.js';
import { setMainContent, renderTicketQr } from '../ui/viewHelpers.js';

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
        card.innerHTML = `
          <div class="event-card-content">
            <div class="event-card-title">${r.eventTitle}</div>
            <div class="event-card-meta">${formatEventDateTime(r.eventDateTime)}</div>
            <div class="event-card-meta">Команда: ${r.teamSize} чел. • ${r.participantName}</div>
            <div style="margin-top:0.5rem" id="qr-${r.id}"></div>
          </div>
        `;
        const qrContainer = card.querySelector(`#qr-${r.id}`);
        if (qrContainer) {
          renderTicketQr(qrContainer, r.ticketId, {
            width: 120,
            showOpenButton: true,
            onOpen: () => navigate(`/ticket/${r.ticketId}`)
          });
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

  setMainContent(main, container);
}
