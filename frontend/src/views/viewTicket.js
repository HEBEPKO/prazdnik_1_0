import { getTicket } from '../services/events.js';
import { formatData, formatTime } from '../ui/formaterData.js';

export async function renderTicket(main, ticketId) {
  main.innerHTML = '<p>Загрузка билета...</p>';
  try {
    const ticket = await getTicket(ticketId);
    const container = document.createElement('div');
    container.className = 'ticket-page';

    const card = document.createElement('div');
    card.className = 'event-card';
    card.style.maxWidth = '480px';
    card.style.margin = '0 auto';

    const formatPrice = (p) => {
      if (p == null) return '—';
      const n = typeof p === 'number' ? p : parseFloat(p);
      return isNaN(n) ? '—' : `${n.toFixed(2)} BYN`;
    };

    const eventDate = ticket.eventDateTime ? new Date(ticket.eventDateTime) : null;
    const formattedDate = eventDate ? formatData(eventDate) : '—';
    const formattedTime = eventDate ? formatTime(eventDate) : '—';

    console.log(formattedDate);
    card.innerHTML = `
      <div class="event-card-content">
        <h1 style="margin:0 0 1rem;font-size:1.5rem">Билет на мероприятие</h1>
        <div class="event-card-title" style="font-size:1.25rem">${ticket.eventTitle || '—'}</div>
        <div class="event-card-meta" style="margin-top:0.5rem">
        <strong>Дата:</strong>
          <span>📅 ${formattedDate}</span>
        <strong>Время:</strong>
          <span>📅 ${formattedTime}</span>
        </div>
        ${ticket.eventLocation ? `<div class="event-card-meta">📍 ${ticket.eventLocation}</div>` : ''}
        ${ticket.eventPrice != null ? `<div class="event-card-meta">💰 ${formatPrice(ticket.eventPrice)}</div>` : ''}
        <hr style="margin:1rem 0;border:none;border-top:1px solid #eee" />
        <div class="event-card-meta"><strong>Участник:</strong> ${ticket.participantName || '—'}</div>
        <div class="event-card-meta">Команда: ${ticket.teamSize ?? '—'} чел.</div>
        <div class="event-card-meta" style="margin-top:0.5rem;font-size:0.85rem;color:#666">ID билета: ${ticket.ticketId || '—'}</div>
      </div>
    `;

    container.appendChild(card);
    main.innerHTML = '';
    main.appendChild(container);
  } catch (err) {
    main.innerHTML = `<p style="color:red">${err.message || 'Билет не найден'}</p>`;
  }
}
