## Праздник-АРТ.by — квиз-платформа

Полноценное веб-приложение для ивент-агентства «Праздник-АРТ.by», специализирующегося на квизах.  
Функционал: просмотр и регистрация на квизы, личный кабинет пользователя, административная панель, уведомления в Telegram и в админке через WebSocket.

### Архитектура

- **Backend**: Java 17+, Spring Boot 3, Spring Security, Spring Data JPA, WebSocket (STOMP), Lombok, Maven, PostgreSQL.
- **Frontend**: React (чистый JS/JSX), React Router, Context API, Fetch (через обертку), адаптивная верстка (Flex/Grid).
- **Инфраструктура**: Docker, Docker Compose, Nginx (раздача статики и обратный прокси к backend), `.env` для чувствительных данных.
- **Интеграции**: Telegram Bot API, WebSocket уведомления.

### Основные возможности

- **Пользователь**
  - Просмотр предстоящих квизов (карточки с изображением, датой/временем, местом, ценой, свободными местами).
  - Регистрация по номеру телефона с SMS-кодом (заглушка: код пишется в лог).
  - Личный кабинет: список регистраций + отмена (если до события > 24 часов).
  - Детальная страница события.

- **Администратор**
  - Авторизация по логину/паролю.
  - CRUD событий с загрузкой изображений.
  - Просмотр регистраций по событиям.
  - Уведомления о новых регистрациях в Telegram и через WebSocket (toast + автообновление).

### Переменные окружения

Рекомендуется создать `.env` рядом с `docker-compose.yml` (пример — `.env.example`):

- `TELEGRAM_BOT_TOKEN` — токен Telegram-бота
- `TELEGRAM_CHAT_ID` — chat_id администратора/чата
- `JWT_SECRET` — секрет для подписи JWT (минимум 32 символа)

Также используются (в Docker выставляются автоматически):

- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`
- `CORS_ALLOWED_ORIGIN` (например `http://localhost`)

### Запуск в Docker (рекомендуется)

```bash
docker-compose build
docker-compose up -d
```

После этого:

- Frontend (SPA): `http://localhost/`
- Backend: `http://localhost:8080/`

### Локальный запуск без Docker

#### Backend

```bash
cd backend
mvn clean package
java -jar target/quiz-app.jar
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Git / Версионирование

Рекомендуемая стратегия ветвления:

- `main` — стабильная версия
- `develop` — интеграционная
- `feature/*` — задачи/фичи

Рекомендация по коммитам: Conventional Commits (`feat:`, `fix:`, `chore:`).

