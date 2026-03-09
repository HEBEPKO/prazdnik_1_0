import React, { useEffect, useState } from 'react';
import { getEvents, registerForEvent } from '../services/events';
import EventCard from '../components/EventCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function HomePage({ onRequireAuth }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const { user, token } = useAuth();

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getEvents();
      setEvents(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleRegisterClick = async (event) => {
    setActionError('');
    if (!token) {
      onRequireAuth();
      return;
    }
    try {
      await registerForEvent(event.id, token);
      await load();
    } catch (e) {
      setActionError(e.message);
    }
  };

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Предстоящие квизы</h1>
      {actionError && <p style={{ color: 'red' }}>{actionError}</p>}
      <div className="event-grid">
        {events.map((ev) => (
          <EventCard
            key={ev.id}
            event={ev}
            isAuthorized={!!user}
            onRegisterClick={handleRegisterClick}
          />
        ))}
      </div>
    </div>
  );
}

