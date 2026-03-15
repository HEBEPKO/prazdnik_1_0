import { adminAuthState } from '../state/adminAuth.js';
import { adminGetRegistrations } from '../services/admin.js';
import { navigate } from './router.js';
import { subscribeRegistrations } from '../ws.js';
import { showToast } from '../ui/toast.js';

let unsubscribeRegs = null;

export async function renderAdminRegistrations(main, id) {
  if (!adminAuthState.token) {
    navigate('/admin/login');
    return;
  }

  const eventId = Number(id);
  main.innerHTML = '<p>Загрузка...</p>';
  try {
    const regs = await adminGetRegistrations(eventId, adminAuthState.token);

    const container = document.createElement('div');
    const h1 = document.createElement('h1');
    h1.textContent = `Регистрации на событие #${eventId}`;
    container.appendChild(h1);

    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.marginTop = '1rem';

    const thead = document.createElement('thead');
    thead.innerHTML =
      '<tr><th>ID</th><th>Имя</th><th>Телефон</th><th>Команда</th><th>Билет</th><th>Дата регистрации</th><th>Статус</th></tr>';
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    regs.forEach((r) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${r.id}</td><td>${r.participantName || ''}</td><td>${r.phoneNumber}</td><td>${r.teamSize || 1}</td><td><code>${r.ticketId || ''}</code></td><td>${new Date(
        r.registrationTime
      ).toLocaleString('ru-RU')}</td><td>${r.status}</td>`;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    container.appendChild(table);

    main.innerHTML = '';
    main.appendChild(container);

    if (unsubscribeRegs) unsubscribeRegs();
    unsubscribeRegs = subscribeRegistrations((reg) => {
      if (Number(reg.eventId) === eventId) {
        showToast(`Новая регистрация: ${reg.participantName} (${reg.phoneNumber})`);
        renderAdminRegistrations(main, id);
      }
    });
  } catch (e) {
    main.innerHTML = `<p style="color:red">${e.message}</p>`;
  }
}

