import { getEvents } from '../services/events.js';
import { openRegisterModal } from '../ui/registerModal.js';
import { formatEventDateTime } from '../ui/formaterData.js';
import { showLoading, showError, setMainContent } from '../ui/viewHelpers.js';

export async function renderHome(main) {
  showLoading(main);
  try {
    const events = await getEvents();
    if (!Array.isArray(events)) {
      throw new Error('Некорректный ответ сервера');
    }

    const container = document.createElement('section');
    container.className = 'events-section';
    const title = document.createElement('h1');
    title.textContent = 'Предстоящие квизы';
    container.appendChild(title);

    if (events.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'event-card-meta';
      empty.style.marginTop = '1rem';
      empty.textContent =
        'Сейчас нет предстоящих квизов. Добавьте мероприятие в админке с датой в будущем — оно появится здесь.';
      container.appendChild(empty);
      setMainContent(main, container);
      return;
    }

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
      meta1.textContent = `${formatEventDateTime(ev.dateTime)} • ${ev.location}`;
      content.appendChild(meta1);

      const meta2 = document.createElement('div');
      meta2.className = 'event-card-meta';
      meta2.textContent = `Цена: ${ev.price} BYN • Свободно мест: ${ev.availableSeats}`;
      content.appendChild(meta2);

      const footer = document.createElement('div');
      footer.className = 'event-card-footer';

      const linkMore = document.createElement('a');
      linkMore.className = 'link';
      linkMore.href = `#/event/${ev.id}`;
      linkMore.textContent = 'Подробнее';
      footer.appendChild(linkMore);

      const btn = document.createElement('button');
      btn.className = 'event-button';
      btn.textContent = ev.availableSeats <= 0 ? 'Мест нет' : 'Записаться';
      btn.disabled = ev.availableSeats <= 0;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openRegisterModal(ev, () => renderHome(main));
      });
      footer.appendChild(btn);

      content.appendChild(footer);
      card.appendChild(content);
      grid.appendChild(card);
    });

    setMainContent(main, container);
  } catch (e) {
    showError(main, e.message);
  }
}
