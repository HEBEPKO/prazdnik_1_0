import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminDeleteEvent, adminGetEvents } from '../../services/admin';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';
import Toast from '../../components/Notification/Toast.jsx';
import { useWebSocket } from '../../hooks/useWebSocket.js';

export default function AdminEventsPage() {
  const { token, logoutAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const load = async () => {
    setError('');
    try {
      const data = await adminGetEvents(token);
      setEvents(data);
    } catch (e) {
      if (e.status === 401) {
        logoutAdmin();
        navigate('/admin/login');
        return;
      }
      setError(e.message);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useWebSocket((reg) => {
    setToast(`Новая регистрация: ${reg.userPhone} на "${reg.eventTitle}"`);
  });

  const handleDelete = async (id) => {
    if (!confirm('Удалить событие?')) return;
    try {
      await adminDeleteEvent(id, token);
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div>
      <h1>События</h1>
      <Link to="/admin/events/new">Создать событие</Link>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left' }}>ID</th>
            <th style={{ textAlign: 'left' }}>Название</th>
            <th style={{ textAlign: 'left' }}>Дата/время</th>
            <th style={{ textAlign: 'left' }}>Место</th>
            <th style={{ textAlign: 'left' }}>Свободно/Всего</th>
            <th style={{ textAlign: 'left' }}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {events.map((ev) => (
            <tr key={ev.id}>
              <td>{ev.id}</td>
              <td>{ev.title}</td>
              <td>{new Date(ev.dateTime).toLocaleString('ru-RU')}</td>
              <td>{ev.location}</td>
              <td>
                {ev.availableSeats}/{ev.totalSeats}
              </td>
              <td>
                <Link to={`/admin/events/${ev.id}/edit`}>Редактировать</Link>{' '}
                <Link to={`/admin/events/${ev.id}/registrations`}>Регистрации</Link>{' '}
                <button onClick={() => handleDelete(ev.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}

