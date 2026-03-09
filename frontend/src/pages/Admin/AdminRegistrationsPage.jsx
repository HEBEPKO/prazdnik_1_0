import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminGetRegistrations } from '../../services/admin';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';
import Toast from '../../components/Notification/Toast.jsx';
import { useWebSocket } from '../../hooks/useWebSocket.js';

export default function AdminRegistrationsPage() {
  const { id } = useParams();
  const eventId = Number(id);
  const { token, logoutAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const [regs, setRegs] = useState([]);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const load = async () => {
    setError('');
    try {
      const data = await adminGetRegistrations(eventId, token);
      setRegs(data);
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
  }, [eventId]);

  useWebSocket((reg) => {
    if (Number(reg.eventId) === eventId) {
      setToast(`Новая регистрация: ${reg.userPhone}`);
      load();
    }
  });

  return (
    <div>
      <h1>Регистрации на событие #{eventId}</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left' }}>ID</th>
            <th style={{ textAlign: 'left' }}>Телефон</th>
            <th style={{ textAlign: 'left' }}>Имя</th>
            <th style={{ textAlign: 'left' }}>Дата регистрации</th>
            <th style={{ textAlign: 'left' }}>Статус</th>
          </tr>
        </thead>
        <tbody>
          {regs.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.userPhone}</td>
              <td>{r.userName}</td>
              <td>{new Date(r.registrationTime).toLocaleString('ru-RU')}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}

