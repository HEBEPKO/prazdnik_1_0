import { adminAuthState } from '../state/adminAuth.js';
import { adminDeleteEvent, adminGetEvents } from '../services/admin.js';
import { navigate } from './router.js';
import { showToast } from '../ui/toast.js';
import { formatEventDateTime } from '../ui/formaterData.js';
import { showLoading, showError, setMainContent, requireAdmin } from '../ui/viewHelpers.js';
import { subscribeRegistrations } from '../ws.js';

let unsubscribe = null;

export async function renderAdminEvents(main) {
  if (!requireAdmin()) return;

  showLoading(main);
  try {
    const events = await adminGetEvents(adminAuthState.token);

    const container = document.createElement('div');
    const h1 = document.createElement('h1');
    h1.textContent = 'События';
    container.appendChild(h1);

    const linkNew = document.createElement('a');
    linkNew.href = '#/admin/events/new';
    linkNew.textContent = 'Создать событие';
    linkNew.addEventListener('click', (e) => {
      e.preventDefault();
      navigate('/admin/events/new');
    });
    container.appendChild(linkNew);

    const errorEl = document.createElement('p');
    errorEl.style.color = 'red';
    errorEl.style.display = 'none';
    container.appendChild(errorEl);

    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.marginTop = '1rem';
    table.style.borderCollapse = 'collapse';

    const thead = document.createElement('thead');
    thead.innerHTML =
      '<tr><th>ID</th><th>Название</th><th>Дата/время</th><th>Место</th><th>Свободно/Всего</th><th>Действия</th></tr>';
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    events.forEach((ev) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${ev.id}</td><td>${ev.title}</td><td>${formatEventDateTime(
        ev.dateTime
      )}</td><td>${ev.location}</td><td>${ev.availableSeats}/${ev.totalSeats}</td>`;
      const tdActions = document.createElement('td');

      const edit = document.createElement('a');
      edit.href = `#/admin/events/${ev.id}/edit`;
      edit.textContent = 'Редактировать';
      edit.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(`/admin/events/${ev.id}/edit`);
      });
      tdActions.appendChild(edit);

      tdActions.appendChild(document.createTextNode(' '));
      const regs = document.createElement('a');
      regs.href = `#/admin/events/${ev.id}/registrations`;
      regs.textContent = 'Регистрации';
      regs.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(`/admin/events/${ev.id}/registrations`);
      });
      tdActions.appendChild(regs);

      tdActions.appendChild(document.createTextNode(' '));
      const del = document.createElement('button');
      del.textContent = 'Удалить';
      del.addEventListener('click', async () => {
        if (!confirm('Удалить событие?')) return;
        try {
          await adminDeleteEvent(ev.id, adminAuthState.token);
          await renderAdminEvents(main);
        } catch (e) {
          errorEl.textContent = e.message;
          errorEl.style.display = 'block';
        }
      });
      tdActions.appendChild(del);

      tr.appendChild(tdActions);
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    container.appendChild(table);

    setMainContent(main, container);

    if (unsubscribe) unsubscribe();
    unsubscribe = subscribeRegistrations((reg) => {
      showToast(`Новая регистрация: ${reg.participantName} на "${reg.eventTitle}"`);
    });
  } catch (e) {
    showError(main, e.message);
  }
}
