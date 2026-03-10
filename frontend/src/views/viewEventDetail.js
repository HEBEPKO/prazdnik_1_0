import { getEvent, registerForEvent } from '../services/events.js';
import { authState } from '../state/auth.js';
import { openAuthModal } from '../ui/authModal.js';

export async function renderEventDetail(main, id) {
  main.innerHTML = '<p>Загрузка...</p>';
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
    meta.textContent = `${new Date(ev.dateTime).toLocaleString('ru-RU')} • ${ev.location}`;
    container.appendChild(meta);

    const price = document.createElement('p');
    price.textContent = `Цена: ${ev.price} BYN`;
    container.appendChild(price);

    const seats = document.createElement('p');
    seats.textContent = `Свободных мест: ${ev.availableSeats}`;
    container.appendChild(seats);

    const err = document.createElement('p');
    err.style.color = 'red';
    err.style.display = 'none';
    container.appendChild(err);

    const btn = document.createElement('button');
    btn.className = 'event-button';
    btn.textContent = ev.availableSeats <= 0 ? 'Мест нет' : 'Записаться';
    btn.disabled = ev.availableSeats <= 0;
    btn.addEventListener('click', async () => {
      err.style.display = 'none';
      if (!authState.token) {
        openAuthModal({ main });
        return;
      }
      try {
        await registerForEvent(id, authState.token);
        btn.textContent = 'Записаны';
        btn.disabled = true;
      } catch (e) {
        err.textContent = e.message;
        err.style.display = 'block';
      }
    });
    container.appendChild(btn);

    main.innerHTML = '';
    main.appendChild(container);
  } catch (e) {
    main.innerHTML = `<p style="color:red">${e.message}</p>`;
  }
}

