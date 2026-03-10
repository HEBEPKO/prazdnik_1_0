import { sendCode, verifyCode } from '../services/auth.js';
import { setUserAuth } from '../state/auth.js';
import { renderHeader } from '../views/layout.js';

let modalEl = null;
let step = 1;
let phone = '';
let code = '';
let name = '';
let error = '';
let loading = false;

export function openAuthModal(app) {
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.className = 'modal-backdrop';
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeAuthModal(app);
    });
    document.body.appendChild(modalEl);
  }
  step = 1;
  phone = '';
  code = '';
  name = '';
  error = '';
  loading = false;
  renderModal(app);
}

export function closeAuthModal(app) {
  if (modalEl) {
    modalEl.remove();
    modalEl = null;
  }
}

function renderModal(app) {
  if (!modalEl) return;
  modalEl.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'modal';

  const title = document.createElement('h2');
  title.textContent = 'Вход по телефону';
  box.appendChild(title);

  if (error) {
    const err = document.createElement('div');
    err.style.color = 'red';
    err.style.marginBottom = '0.5rem';
    err.textContent = error;
    box.appendChild(err);
  }

  if (step === 1) {
    const label = document.createElement('label');
    label.textContent = 'Телефон:';
    const input = document.createElement('input');
    input.type = 'tel';
    input.placeholder = '+375...';
    input.style.width = '100%';
    input.style.marginTop = '0.25rem';
    input.value = phone;
    input.addEventListener('input', (e) => (phone = e.target.value));
    label.appendChild(input);
    box.appendChild(label);

    const btn = document.createElement('button');
    btn.textContent = 'Отправить код';
    btn.style.marginTop = '0.75rem';
    btn.style.width = '100%';
    btn.disabled = loading;
    btn.addEventListener('click', () => handleSendCode(app));
    box.appendChild(btn);
  } else {
    const nameLabel = document.createElement('label');
    nameLabel.textContent = 'Имя (по желанию):';
    const nameInput = document.createElement('input');
    nameInput.style.width = '100%';
    nameInput.style.marginTop = '0.25rem';
    nameInput.value = name;
    nameInput.addEventListener('input', (e) => (name = e.target.value));
    nameLabel.appendChild(nameInput);
    box.appendChild(nameLabel);

    const codeLabel = document.createElement('label');
    codeLabel.style.display = 'block';
    codeLabel.style.marginTop = '0.5rem';
    codeLabel.textContent = 'Код из SMS:';
    const codeInput = document.createElement('input');
    codeInput.style.width = '100%';
    codeInput.style.marginTop = '0.25rem';
    codeInput.value = code;
    codeInput.addEventListener('input', (e) => (code = e.target.value));
    codeLabel.appendChild(codeInput);
    box.appendChild(codeLabel);

    const btn = document.createElement('button');
    btn.textContent = 'Подтвердить';
    btn.style.marginTop = '0.75rem';
    btn.style.width = '100%';
    btn.disabled = loading;
    btn.addEventListener('click', () => handleVerify(app));
    box.appendChild(btn);
  }

  const cancelBtn = document.createElement('button');
  cancelBtn.textContent = 'Отмена';
  cancelBtn.style.marginTop = '0.75rem';
  cancelBtn.style.width = '100%';
  cancelBtn.addEventListener('click', () => closeAuthModal(app));
  box.appendChild(cancelBtn);

  modalEl.appendChild(box);
}

async function handleSendCode(app) {
  error = '';
  loading = true;
  renderModal(app);
  try {
    await sendCode(phone);
    step = 2;
  } catch (e) {
    error = e.message;
  } finally {
    loading = false;
    renderModal(app);
  }
}

async function handleVerify(app) {
  error = '';
  loading = true;
  renderModal(app);
  try {
    const res = await verifyCode(phone, code, name);
    setUserAuth(res.token, { userId: res.userId, phoneNumber: res.phoneNumber, name: res.name });
    closeAuthModal(app);
    renderHeader(app);
  } catch (e) {
    error = e.message;
  } finally {
    loading = false;
    renderModal(app);
  }
}

