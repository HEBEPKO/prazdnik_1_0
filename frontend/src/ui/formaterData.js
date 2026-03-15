export function formatData(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // месяцы с 0
    const year = String(date.getFullYear()).slice(-2); // последние две цифры года
    const formattedDate = `${day}-${month}-${year}`; // "22-03-26"
    return formattedDate;
}

export function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const formattedTime = `${hours}:${minutes}`; // "19:00"
    return formattedTime;
}
