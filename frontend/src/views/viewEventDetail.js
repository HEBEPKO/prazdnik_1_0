import { getEvent } from '../services/events.js';
import { openRegisterModal } from '../ui/registerModal.js';
import { formatEventDateTime } from '../ui/formaterData.js';
import { showLoading, showError, setMainContent } from '../ui/viewHelpers.js';

export async function renderEventDetail(main, id) {
  showLoading(main);
  try {
    const ev = await getEvent(id);
    const container = document.createElement('div');

    const h1 = document.createElement('h1');
    h1.textContent = ev.title;
    container.appendChild(h1);

    if (ev.imageUrl) {
      const img = document.createElement('img');
      img.src = ev.imageUrl;
      img.alt = ev.title;
      img.style.maxWidth = '100%';
      img.style.borderRadius = '0.75rem';
      container.appendChild(img);
    }

    if (ev.description) {
      const p = document.createElement('p');
      p.textContent = ev.description;
      container.appendChild(p);
    }

    const meta = document.createElement('p');
    meta.textContent = `${formatEventDateTime(ev.dateTime)} • ${ev.location}`;
    container.appendChild(meta);

    const price = document.createElement('p');
    price.textContent = `Цена: ${ev.price} BYN`;
    container.appendChild(price);

    const seats = document.createElement('p');
    seats.textContent = `Свободных мест: ${ev.availableSeats}`;
    container.appendChild(seats);

    const btn = document.createElement('button');
    btn.className = 'event-button';
    btn.textContent = ev.availableSeats <= 0 ? 'Мест нет' : 'Записаться';
    btn.disabled = ev.availableSeats <= 0;
    btn.addEventListener('click', () => {
      openRegisterModal(ev, () => renderEventDetail(main, id));
    });
    container.appendChild(btn);

    setMainContent(main, container);
  } catch (e) {
    showError(main, e.message);
  }
}
