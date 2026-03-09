import React, { useEffect, useState } from 'react';
import { cancelRegistration, getUserRegistrations } from '../services/events';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProfilePage() {
  const { token } = useAuth();
  const [regs, setRegs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getUserRegistrations(token);
      setRegs(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCancel = async (reg) => {
    try {
      await cancelRegistration(reg.eventId, token);
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Мои записи</h1>
      {regs.length === 0 && <p>Вы ещё не записывались на события.</p>}
      <ul>
        {regs.map((r) => (
          <li key={r.id} style={{ marginBottom: '0.5rem' }}>
            <strong>{r.eventTitle}</strong> — {new Date(r.registrationTime).toLocaleString('ru-RU')}
            <button style={{ marginLeft: '0.5rem' }} onClick={() => handleCancel(r)}>
              Отменить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

