export function formatData(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  return `${day}-${month}-${year}`;
}

export function formatTime(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function formatEventDateTime(dateTime) {
  if (!dateTime) return '—';
  return new Date(dateTime).toLocaleString('ru-RU');
}

export function formatPrice(price) {
  if (price == null) return '—';
  const n = typeof price === 'number' ? price : parseFloat(price);
  return Number.isNaN(n) ? '—' : `${n.toFixed(2)} BYN`;
}
