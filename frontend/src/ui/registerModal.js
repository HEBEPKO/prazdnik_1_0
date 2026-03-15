import { registerForEvent } from '../services/events.js';
import { showToast } from './toast.js';
import { navigate } from '../views/router.js';
import QRCode from 'qrcode';

let modalEl = null;

export function openRegisterModal(event, onSuccess) {
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.className = 'modal-backdrop';
    document.body.appendChild(modalEl);
  }
  modalEl.innerHTML = '';
  modalEl.style.display = 'flex';

  const box = document.createElement('div');
  box.className = 'modal';
  box.style.maxWidth = '420px';

  const title = document.createElement('h2');
  title.textContent = `Запись на "${event.title}"`;
  box.appendChild(title);

  const errorEl = document.createElement('div');
  errorEl.className = 'modal-error';
  errorEl.style.color = 'red';
  errorEl.style.marginBottom = '0.5rem';
  errorEl.style.display = 'none';
  box.appendChild(errorEl);

  const form = document.createElement('form');
  form.innerHTML = `
    <label style="display:block;margin-bottom:0.5rem">
      Имя: <input type="text" name="name" required placeholder="Ваше имя" style="width:100%;margin-top:0.25rem" />
    </label>
    <label style="display:block;margin-bottom:0.5rem">
      Телефон: <input type="tel" name="phone" required placeholder="+375291234567" style="width:100%;margin-top:0.25rem" />
    </label>
    <label style="display:block;margin-bottom:0.5rem">
      Количество человек в команде: <input type="number" name="teamSize" min="1" max="50" value="1" required style="width:100%;margin-top:0.25rem" />
    </label>
    <button type="submit" style="margin-top:0.75rem;width:100%">Записаться</button>
  `;

  const cancelBtn = document.createElement('button');
  cancelBtn.textContent = 'Отмена';
  cancelBtn.type = 'button';
  cancelBtn.style.marginTop = '0.5rem';
  cancelBtn.style.width = '100%';
  cancelBtn.addEventListener('click', () => closeRegisterModal());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl.style.display = 'none';
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const teamSize = parseInt(form.teamSize.value, 10) || 1;

    try {
      const reg = await registerForEvent(event.id, { name, phone, teamSize });
      showToast('Регистрация успешна!');
      box.innerHTML = '';

      const successTitle = document.createElement('h2');
      successTitle.textContent = 'Успешно!';
      successTitle.style.color = 'green';
      box.appendChild(successTitle);

      const qrContainer = document.createElement('div');
      qrContainer.style.marginTop = '1rem';
      qrContainer.style.textAlign = 'center';
      const qrCanvas = document.createElement('canvas');
      qrContainer.appendChild(qrCanvas);
      box.appendChild(qrContainer);

      const ticketUrl = `${window.location.origin}${window.location.pathname || ''}#/ticket/${reg.ticketId}`;
      const ticketInfo = document.createElement('p');
      ticketInfo.style.marginTop = '0.5rem';
      ticketInfo.style.fontSize = '0.85rem';
      ticketInfo.textContent = 'QR-код ведёт на страницу билета';
      box.appendChild(ticketInfo);

      const openTicketBtn = document.createElement('button');
      openTicketBtn.textContent = 'Открыть билет';
      openTicketBtn.type = 'button';
      openTicketBtn.style.marginTop = '0.5rem';
      openTicketBtn.style.width = '100%';
      openTicketBtn.addEventListener('click', () => {
        closeRegisterModal();
        navigate(`/ticket/${reg.ticketId}`);
        onSuccess && onSuccess();
      });
      box.appendChild(openTicketBtn);

      const closeBtn = document.createElement('button');
      closeBtn.textContent = 'Закрыть';
      closeBtn.style.marginTop = '1rem';
      closeBtn.style.width = '100%';
      closeBtn.addEventListener('click', () => {
        closeRegisterModal();
        onSuccess && onSuccess();
      });
      box.appendChild(closeBtn);

      QRCode.toCanvas(qrCanvas, ticketUrl, { width: 200, margin: 2 }, (err) => {
        if (err) console.error('QR error', err);
      });
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.style.display = 'block';
      showToast(err.message, 5000);
    }
  });

  box.appendChild(form);
  box.appendChild(cancelBtn);
  modalEl.appendChild(box);

  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeRegisterModal();
  });
}

export function closeRegisterModal() {
  if (modalEl) {
    modalEl.style.display = 'none';
    modalEl.innerHTML = '';
  }
}
