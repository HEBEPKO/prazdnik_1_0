let toastTimeoutId = null;

export function showToast(message, duration = 4000) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    Object.assign(el.style, {
      position: 'fixed',
      right: '1rem',
      bottom: '1rem',
      background: '#111827',
      color: '#f9fafb',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      boxShadow: '0 10px 25px rgba(15,23,42,0.35)',
      zIndex: '50'
    });
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.style.display = 'block';

  if (toastTimeoutId) clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    el.style.display = 'none';
  }, duration);
}

