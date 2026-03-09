import React from 'react';
import { Link } from 'react-router-dom';

export default function EventCard({ event, onRegisterClick, isAuthorized }) {
  const disabled = event.availableSeats <= 0;

  return (
    <div className="event-card">
      {event.imageUrl && <img src={event.imageUrl} alt={event.title} />}
      <div className="event-card-content">
        <div className="event-card-title">{event.title}</div>
        <div className="event-card-meta">
          {new Date(event.dateTime).toLocaleString('ru-RU')} • {event.location}
        </div>
        <div className="event-card-meta">
          Цена: {event.price} BYN • Свободно мест: {event.availableSeats}
        </div>
        <div className="event-card-footer">
          <Link to={`/event/${event.id}`}>Подробнее</Link>
          <button
            className="event-button"
            disabled={disabled}
            onClick={() => onRegisterClick(event)}
            title={!isAuthorized ? 'Войдите, чтобы записаться' : ''}
          >
            {disabled ? 'Мест нет' : 'Записаться'}
          </button>
        </div>
      </div>
    </div>
  );
}

