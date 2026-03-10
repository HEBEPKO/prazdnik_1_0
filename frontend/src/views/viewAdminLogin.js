import { adminLogin } from '../services/auth.js';
import { setAdminAuth } from '../state/adminAuth.js';
import { renderHeader } from './layout.js';
import { navigate } from './router.js';

export function renderAdminLogin(main) {
  main.innerHTML = '';
  const container = document.createElement('div');
  container.style.maxWidth = '420px';
  container.style.margin = '2rem auto';

  const h1 = document.createElement('h1');
  h1.textContent = 'Админ — вход';
  container.appendChild(h1);

  const errorEl = document.createElement('p');
  errorEl.style.color = 'red';
  errorEl.style.display = 'none';
  container.appendChild(errorEl);

  const form = document.createElement('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl.style.display = 'none';
    try {
      const res = await adminLogin(usernameInput.value, passwordInput.value);
      setAdminAuth(res.token, { adminId: res.adminId, username: res.username, role: res.role });
      renderHeader();
      navigate('/admin/events');
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.style.display = 'block';
    }
  });

  const usernameLabel = document.createElement('label');
  usernameLabel.style.display = 'block';
  usernameLabel.style.marginBottom = '0.5rem';
  usernameLabel.textContent = 'Логин:';
  const usernameInput = document.createElement('input');
  usernameInput.style.width = '100%';
  usernameLabel.appendChild(usernameInput);
  form.appendChild(usernameLabel);

  const passwordLabel = document.createElement('label');
  passwordLabel.style.display = 'block';
  passwordLabel.style.marginBottom = '0.5rem';
  passwordLabel.textContent = 'Пароль:';
  const passwordInput = document.createElement('input');
  passwordInput.type = 'password';
  passwordInput.style.width = '100%';
  passwordLabel.appendChild(passwordInput);
  form.appendChild(passwordLabel);

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = 'Войти';
  form.appendChild(submit);

  container.appendChild(form);

  const info = document.createElement('p');
  info.style.marginTop = '1rem';
  info.style.color = '#6b7280';
  info.innerHTML = 'По умолчанию (dev): <code>admin / admin123</code>';
  container.appendChild(info);

  main.appendChild(container);
}

