import { getUserRegistrations, cancelRegistration } from '../services/events.js';
import { authState } from '../state/auth.js';

export async function renderProfile(main) {
  if (!authState.token) {
    main.innerHTML = '<p>Требуется авторизация.</p>';
    return;
  }

  main.innerHTML = '<p>Загрузка...</p>';
  try {
    const regs = await getUserRegistrations(authState.token);
    const container = document.createElement('div');
    const h1 = document.createElement('h1');
    h1.textContent = 'Мои записи';
    container.appendChild(h1);

    if (!regs.length) {
      const p = document.createElement('p');
      p.textContent = 'Вы ещё не записывались на события.';
      container.appendChild(p);
      main.innerHTML = '';
      main.appendChild(container);
      return;
    }

    const list = document.createElement('ul');
    regs.forEach((r) => {
      const li = document.createElement('li');
      li.style.marginBottom = '0.5rem';
      li.textContent = `${r.eventTitle} — ${new Date(r.registrationTime).toLocaleString('ru-RU')}`;
      const btn = document.createElement('button');
      btn.style.marginLeft = '0.5rem';
      btn.textContent = 'Отменить';
      btn.addEventListener('click', async () => {
        try {
          await cancelRegistration(r.eventId, authState.token);
          await renderProfile(main);
        } catch (e) {
          alert(e.message);
        }
      });
      li.appendChild(btn);
      list.appendChild(li);
    });

    container.appendChild(list);
    main.innerHTML = '';
    main.appendChild(container);
  } catch (e) {
    main.innerHTML = `<p style="color:red">${e.message}</p>`;
  }
}

