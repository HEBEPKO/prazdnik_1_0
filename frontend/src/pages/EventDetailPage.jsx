import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEvent, registerForEvent } from '../services/events';
import { useAuth } from '../context/AuthContext.jsx';

export default function EventDetailPage({ onRequireAuth }) {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [registerLoading, setRegisterLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const { token } = useAuth();

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getEvent(id);
      setEvent(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleRegister = async () => {
    setSuccess('');
    if (!token) {
      onRequireAuth();
      return;
    }
    setRegisterError('');
    setRegisterLoading(true);
    try {
      await registerForEvent(id, token);
      setSuccess('Вы успешно записались');
      await load();
    } catch (e) {
      setRegisterError(e.message);
    } finally {
      setRegisterLoading(false);
    }
  };

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!event) return null;

  return (
    <div>
      <h1>{event.title}</h1>
      {event.imageUrl && (
        <img
          src={event.imageUrl}
          alt={event.title}
          style={{ maxWidth: '100%', borderRadius: '0.75rem' }}
        />
      )}
      {event.description && <p>{event.description}</p>}
      <p>
        {new Date(event.dateTime).toLocaleString('ru-RU')} • {event.location}
      </p>
      <p>Цена: {event.price} BYN</p>
      <p>Свободных мест: {event.availableSeats}</p>

      {success && <p style={{ color: 'green' }}>{success}</p>}
      {registerError && <p style={{ color: 'red' }}>{registerError}</p>}

      <button
        className="event-button"
        disabled={event.availableSeats <= 0 || registerLoading}
        onClick={handleRegister}
      >
        {event.availableSeats <= 0 ? 'Мест нет' : 'Записаться'}
      </button>
    </div>
  );
}

