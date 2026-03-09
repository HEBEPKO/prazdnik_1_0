import React, { useEffect } from 'react';

export default function Toast({ message, onClose, duration = 4000 }) {
  useEffect(() => {
    const id = setTimeout(onClose, duration);
    return () => clearTimeout(id);
  }, [onClose, duration]);

  return (
    <div
      style={{
        position: 'fixed',
        right: '1rem',
        bottom: '1rem',
        background: '#111827',
        color: '#f9fafb',
        padding: '0.75rem 1rem',
        borderRadius: '0.5rem',
        boxShadow: '0 10px 25px rgba(15,23,42,0.35)',
        zIndex: 50
      }}
    >
      {message}
    </div>
  );
}

