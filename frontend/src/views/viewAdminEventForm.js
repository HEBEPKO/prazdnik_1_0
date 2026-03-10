import { adminAuthState } from '../state/adminAuth.js';
import { adminCreateOrUpdateEvent, adminGetEvent } from '../services/admin.js';
import { navigate } from './router.js';

export async function renderAdminEventForm(main, id) {
  if (!adminAuthState.token) {
    navigate('/admin/login');
    return;
  }

  main.innerHTML = '<p>Загрузка...</p>';

  const isEdit = Boolean(id);
  let formState = {
    title: '',
    description: '',
    dateTime: '',
    location: '',
    price: '',
    totalSeats: 10
  };
  let imageFile = null;

  try {
    if (isEdit) {
      const ev = await adminGetEvent(id, adminAuthState.token);
      formState = {
        title: ev.title,
        description: ev.description || '',
        dateTime: ev.dateTime?.substring(0, 16) || '',
        location: ev.location,
        price: ev.price,
        totalSeats: ev.totalSeats
      };
    }

    const container = document.createElement('div');
    container.style.maxWidth = '680px';

    const h1 = document.createElement('h1');
    h1.textContent = isEdit ? 'Редактировать событие' : 'Создать событие';
    container.appendChild(h1);

    const errorEl = document.createElement('p');
    errorEl.style.color = 'red';
    errorEl.style.display = 'none';
    container.appendChild(errorEl);

    const form = document.createElement('form');

    const titleLabel = document.createElement('label');
    titleLabel.style.display = 'block';
    titleLabel.style.marginBottom = '0.5rem';
    titleLabel.textContent = 'Название:';
    const titleInput = document.createElement('input');
    titleInput.name = 'title';
    titleInput.style.width = '100%';
    titleInput.value = formState.title;
    titleInput.addEventListener('input', (e) => (formState.title = e.target.value));
    titleLabel.appendChild(titleInput);
    form.appendChild(titleLabel);

    const descLabel = document.createElement('label');
    descLabel.style.display = 'block';
    descLabel.style.marginBottom = '0.5rem';
    descLabel.textContent = 'Описание:';
    const descInput = document.createElement('textarea');
    descInput.name = 'description';
    descInput.style.width = '100%';
    descInput.style.minHeight = '120px';
    descInput.value = formState.description;
    descInput.addEventListener('input', (e) => (formState.description = e.target.value));
    descLabel.appendChild(descInput);
    form.appendChild(descLabel);

    const dtLabel = document.createElement('label');
    dtLabel.style.display = 'block';
    dtLabel.style.marginBottom = '0.5rem';
    dtLabel.textContent = 'Дата/время:';
    const dtInput = document.createElement('input');
    dtInput.type = 'datetime-local';
    dtInput.name = 'dateTime';
    dtInput.value = formState.dateTime;
    dtInput.addEventListener('input', (e) => (formState.dateTime = e.target.value));
    dtLabel.appendChild(dtInput);
    form.appendChild(dtLabel);

    const locLabel = document.createElement('label');
    locLabel.style.display = 'block';
    locLabel.style.marginBottom = '0.5rem';
    locLabel.textContent = 'Место:';
    const locInput = document.createElement('input');
    locInput.name = 'location';
    locInput.style.width = '100%';
    locInput.value = formState.location;
    locInput.addEventListener('input', (e) => (formState.location = e.target.value));
    locLabel.appendChild(locInput);
    form.appendChild(locLabel);

    const priceLabel = document.createElement('label');
    priceLabel.style.display = 'block';
    priceLabel.style.marginBottom = '0.5rem';
    priceLabel.textContent = 'Цена (BYN):';
    const priceInput = document.createElement('input');
    priceInput.type = 'number';
    priceInput.step = '0.01';
    priceInput.name = 'price';
    priceInput.value = formState.price;
    priceInput.addEventListener('input', (e) => (formState.price = e.target.value));
    priceLabel.appendChild(priceInput);
    form.appendChild(priceLabel);

    const totalLabel = document.createElement('label');
    totalLabel.style.display = 'block';
    totalLabel.style.marginBottom = '0.5rem';
    totalLabel.textContent = 'Всего мест:';
    const totalInput = document.createElement('input');
    totalInput.type = 'number';
    totalInput.min = '1';
    totalInput.name = 'totalSeats';
    totalInput.value = formState.totalSeats;
    totalInput.addEventListener('input', (e) => (formState.totalSeats = e.target.value));
    totalLabel.appendChild(totalInput);
    form.appendChild(totalLabel);

    const imgLabel = document.createElement('label');
    imgLabel.style.display = 'block';
    imgLabel.style.marginBottom = '0.5rem';
    imgLabel.textContent = 'Изображение:';
    const imgInput = document.createElement('input');
    imgInput.type = 'file';
    imgInput.accept = 'image/*';
    imgInput.addEventListener('change', (e) => {
      imageFile = e.target.files?.[0] || null;
    });
    imgLabel.appendChild(imgInput);
    form.appendChild(imgLabel);

    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.textContent = 'Сохранить';
    submit.style.marginTop = '0.75rem';
    form.appendChild(submit);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorEl.style.display = 'none';
      try {
        const localDateTime =
          formState.dateTime?.length === 16 ? `${formState.dateTime}:00` : formState.dateTime;
        const data = {
          ...formState,
          price: Number(formState.price),
          totalSeats: Number(formState.totalSeats),
          dateTime: localDateTime
        };
        await adminCreateOrUpdateEvent({ id, data, image: imageFile, token: adminAuthState.token });
        navigate('/admin/events');
      } catch (err) {
        errorEl.textContent = err.message;
        errorEl.style.display = 'block';
      }
    });

    container.appendChild(form);
    main.innerHTML = '';
    main.appendChild(container);
  } catch (e) {
    main.innerHTML = `<p style="color:red">${e.message}</p>`;
  }
}

