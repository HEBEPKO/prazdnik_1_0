## Станция Праздник — квиз-платформа

Веб-приложение для ивент-агентства «Станция Праздник»: просмотр и регистрация на квизы, «Мои записи», админ-панель, QR-билеты, уведомления в Telegram и WebSocket.

### Архитектура

- **Backend**: Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA, WebSocket (STOMP), PostgreSQL, Maven.
- **Frontend**: Vanilla JS, Vite, hash-router, Fetch API.
- **Инфраструктура**: Docker Compose, Nginx (frontend), `.env` для секретов.

### Основные возможности

- **Пользователь**
  - Карточки предстоящих квизов (дата, место, цена, свободные места).
  - Регистрация по имени и телефону (без SMS).
  - «Мои записи» — поиск по телефону, QR-код и страница билета.
  - Детальная страница события.

- **Администратор**
  - Авторизация по логину/паролю (JWT).
  - CRUD событий с загрузкой изображений.
  - Просмотр регистраций по событиям.
  - Уведомления о новых регистрациях в Telegram и через WebSocket.

### Профили Spring Boot

| Профиль | Назначение |
|---------|------------|
| `local` | Локальная разработка: PostgreSQL, `ddl-auto: update`, сидеры, debug-логи |
| `prod` | Docker/production: `ddl-auto: validate`, сидеры выключены, `/uploads` |
| `test` | Unit/integration-тесты (H2 in-memory) |

### Переменные окружения

Создайте `.env` рядом с `docker-compose.yml` (пример — `.env.example`):

- `TELEGRAM_BOT_TOKEN` — токен Telegram-бота
- `TELEGRAM_CHAT_ID` — chat_id администратора
- `JWT_SECRET` — секрет JWT (минимум 32 символа)
- `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`
- `CORS_ALLOWED_ORIGIN` — origin фронтенда (например `http://localhost` или `http://localhost:5173`)

### Запуск в Docker

```bash
docker-compose build
docker-compose up -d
```

- Frontend: `http://localhost/`
- Backend: `http://localhost:8080/`
- Профиль backend: `prod` (задаётся в `docker-compose.yml`)

### Локальный запуск без Docker

Первый раз — скопируйте конфиги (они не хранятся в git):

```powershell
copy .env.example .env
copy backend\src\main\resources\application-local.yml.example backend\src\main\resources\application-local.yml
```

Заполните `.env` своими значениями (Telegram, JWT, пароль PostgreSQL).

**Backend** (профиль `local`, PostgreSQL на `localhost:5432`, БД `eventdb`):

```bash
cd backend
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```

Или из корня проекта:

```powershell
.\run.ps1
```

`.env` в корне подхватывается через `DotEnvLoader` (Telegram, JWT и т.д.).

**Frontend**:

```bash
cd frontend
npm install
npm run dev
```

Откройте `http://localhost:5173`. API проксируется на `localhost:8080`.

**Админ по умолчанию** (если сидер включён): `admin` / `admin123`

### Тесты

```bash
cd backend && mvn test
cd frontend && npm run test:run
```

### Git

- `main` — стабильная версия
- `develop` — интеграционная
- `feature/*` — задачи

Коммиты: Conventional Commits (`feat:`, `fix:`, `chore:`).

### Безопасность

Если секреты случайно попали в репозиторий — см. [docs/SECURITY.md](docs/SECURITY.md) (ротация JWT, отзыв Telegram-токена в BotFather).
