# Resto Mini App v7.2 — Dark Operator AI Reporting MVP

Telegram Mini App для ресторанов и сетей ресторанов: ежедневная AI-отчётность, план-факт, сеть, риски, план действий, прогноз, смены, неделя, заказы, команда, блюда, AI-чат, отчёты, уведомления, доступы, управление KPI, импорт данных, AI-анализ, задачи и демо-режим.

## Что нового в v7.2

- Новый тёмный визуальный стиль `Dark Operator`: графит, зелёный money-accent и золотой премиум-акцент.

- Все функции v6/v7 сохранены.
- Добавлена вкладка `Импорт` для preview загрузки CSV/Excel выгрузки iiko.
- Вкладка `AI-аудит` переупакована как более нейтральный `AI-анализ` за 7–30 дней.
- Добавлена вкладка `Задачи`: AI-рекомендации превращаются в Action Tracker.
- Вкладка `Презент.` переупакована как `Демо`: режим показа клиенту без технического шума.
- Возвращена вкладка `Неделя`, которая уже была в коде, но не была доступна из меню.
- Добавлены API routes: `/api/network`, `/api/actions`, `/api/import/preview`.
- Добавлен `.env.example`.
- Исправлены scripts без top-level await, чтобы их можно было запускать через `npm run ...`.
- Обновлён визуальный стиль: меньше сходства с сине-розовой SaaS-подачей, больше делового отчётного интерфейса.

## Быстрый деплой на Vercel

1. Создай новый GitHub-репозиторий.
2. Загрузи в него содержимое этой папки: `app`, `lib`, `docs`, `scripts`, `package.json`, `README.md`, `.env.example`.
3. В Vercel создай новый проект.
4. Проверь:
   - Application Preset: `Next.js`
   - Root Directory: `./`
5. Добавь переменную:
   - `BOT_TOKEN=токен_бота`
6. Нажми Deploy.
7. После деплоя вставь Vercel URL в Telegram bot menu button.

## OpenAI

Без ключа AI-чат работает в demo/fallback режиме.

Чтобы включить реальный AI:

```env
OPENAI_API_KEY=твой_openai_key
OPENAI_MODEL=gpt-4.1-mini
```

## Supabase

По умолчанию v7.2 работает в demo-live режиме.

Чтобы начать подключение к Supabase:

```env
USE_SUPABASE=true
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=service_role_key
```

Схему таблиц смотри в `docs/SUPABASE_SCHEMA.sql`.

## iiko / Айка

Правильный путь для первого клиента:

1. Показать v7.2 demo.
2. Взять выгрузку iiko за 7–30 дней.
3. Через вкладку `Импорт` показать preview полей.
4. Загрузить данные в Supabase.
5. Показать план-факт, риски, AI-анализ, прогноз, точки сети и задачи.
6. Потом подключать n8n и API.

Не подключай iiko напрямую во frontend mini app.

## Проверка структуры

```bash
npm run check:structure
```

## Telegram scripts

```bash
BOT_TOKEN=xxx WEBAPP_URL=https://your-app.vercel.app npm run setup:telegram-menu
BOT_TOKEN=xxx WEBAPP_URL=https://your-app.vercel.app CHAT_ID=123 npm run send:open-button
```
