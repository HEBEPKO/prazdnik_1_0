# Ротация секретов

Если секреты попали в git (например, через `.env.example`), выполните:

## JWT (`JWT_SECRET`)

1. Сгенерируйте новый ключ (минимум 32 символа), например:

   ```powershell
   [Convert]::ToBase64String((1..48 | ForEach-Object { Get-Random -Maximum 256 }))
   ```

2. Запишите его в `.env` (не в `.env.example`):

   ```
   JWT_SECRET=ваш-новый-секрет
   ```

3. Перезапустите backend. Все выданные admin JWT станут недействительными — потребуется повторный вход в админку.

## Telegram (`TELEGRAM_BOT_TOKEN`)

Отозвать токен можно **только** через [@BotFather](https://t.me/BotFather):

1. Откройте @BotFather в Telegram.
2. Отправьте `/mybots`.
3. Выберите бота проекта.
4. **API Token** → **Revoke current token**.
5. Скопируйте **новый** токен в `.env`:

   ```
   TELEGRAM_BOT_TOKEN=новый-токен-от-BotFather
   ```

6. Перезапустите backend.

> Старый токен после Revoke перестаёт работать немедленно.

## Что не коммитить

- `.env` — только `.env.example` с placeholders
- `application-local.yml` — только `application-local.yml.example`
- `backend/uploads/` — пользовательские файлы
- логи, `target/`, `node_modules/`, `coverage/`

См. также `.gitignore`.
