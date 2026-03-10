import { getEvents, registerForEvent } from '../services/events.js';
import { authState } from '../state/auth.js';
import { openAuthModal } from '../ui/authModal.js';

export async function renderHome(main) {
  main.innerHTML = '<p>Загрузка...</p>';
  try {
    const events = await getEvents();
    const container = document.createElement('div');
    const title = document.createElement('h1');
    title.textContent = 'Предстоящие квизы';
    container.appendChild(title);

    const errorEl = document.createElement('p');
    errorEl.style.color = 'red';
    errorEl.style.display = 'none';
    container.appendChild(errorEl);

    const grid = document.createElement('div');
    grid.className = 'event-grid';
    container.appendChild(grid);

    events.forEach((ev) => {
      const card = document.createElement('div');
      card.className = 'event-card';

      if (ev.imageUrl) {
        const img = document.createElement('img');
        img.src = ev.imageUrl;
        img.alt = ev.title;
        card.appendChild(img);
      }

      const content = document.createElement('div');
      content.className = 'event-card-content';

      const titleEl = document.createElement('div');
      titleEl.className = 'event-card-title';
      titleEl.textContent = ev.title;
      content.appendChild(titleEl);

      const meta1 = document.createElement('div');
      meta1.className = 'event-card-meta';
      meta1.textContent = `${new Date(ev.dateTime).toLocaleString('ru-RU')} • ${ev.location}`;
      content.appendChild(meta1);

      const meta2 = document.createElement('div');
      meta2.className = 'event-card-meta';
      meta2.textContent = `Цена: ${ev.price} BYN • Свободно мест: ${ev.availableSeats}`;
      content.appendChild(meta2);

      const footer = document.createElement('div');
      footer.className = 'event-card-footer';

      const linkMore = document.createElement('a');
      linkMore.href = `#/event/${ev.id}`;
      linkMore.textContent = 'Подробнее';
      footer.appendChild(linkMore);

      const btn = document.createElement('button');
      btn.className = 'event-button';
      btn.textContent = ev.availableSeats <= 0 ? 'Мест нет' : 'Записаться';
      btn.disabled = ev.availableSeats <= 0;
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        errorEl.style.display = 'none';
        if (!authState.token) {
          openAuthModal({ main });
          return;
        }
        try {
          await registerForEvent(ev.id, authState.token);
          btn.textContent = 'Записаны';
          btn.disabled = true;
        } catch (err) {
          errorEl.textContent = err.message;
          errorEl.style.display = 'block';
        }
      });
      footer.appendChild(btn);

      content.appendChild(footer);
      card.appendChild(content);
      grid.appendChild(card);
    });

    main.innerHTML = '';
    main.appendChild(container);
  } catch (e) {
    main.innerHTML = `<p style="color:red">${e.message}</p>`;
  }
}

