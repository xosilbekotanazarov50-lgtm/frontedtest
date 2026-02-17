# Telegram Shop - Frontend

React + TypeScript + Vite приложение для Telegram WebApp.

## Разработка

### Установка зависимостей

```bash
npm install
```

### Запуск dev сервера

```bash
npm run dev
```

Откроется на http://localhost:3000

### Сборка для продакшена

```bash
npm run build
```

Собранные файлы в `dist/`

## Структура проекта

```
src/
├── api/              # API клиенты
│   ├── client.ts     # Axios instance с Telegram auth
│   ├── products.ts   # Products API
│   ├── categories.ts # Categories API
│   ├── cart.ts       # Cart API
│   └── orders.ts     # Orders API
├── components/       # React компоненты
│   ├── BottomNav.tsx # Нижняя навигация
│   └── ProductCard.tsx # Карточка товара
├── pages/            # Страницы
│   ├── Home.tsx      # Главная (список товаров)
│   ├── Categories.tsx # Категории
│   ├── Cart.tsx      # Корзина
│   └── Profile.tsx   # Профиль + история заказов
├── store/            # Zustand stores
│   └── cartStore.ts  # Корзина state
├── types/            # TypeScript типы
│   └── index.ts      # Типы данных
├── utils/            # Утилиты
│   ├── telegram.ts   # Telegram WebApp SDK helpers
│   └── format.ts     # Форматирование (цена, дата, etc)
├── App.tsx           # Главный компонент
├── App.css           # Глобальные стили
└── main.tsx          # Точка входа
```

## Особенности

### Telegram WebApp SDK

- Автоматическая инициализация при запуске
- Haptic feedback при взаимодействии
- Main Button для оформления заказа
- Back Button где необходимо
- Адаптация под тему Telegram (light/dark)

### Авторизация

- Автоматическая отправка `initData` в каждом запросе
- Валидация на backend через HMAC signature

### Корзина

- Zustand store с persist
- Optimistic updates для UX
- Sync с backend после каждого действия
- Отображение badge с количеством товаров

### Оформление заказа

- Idempotency protection (UUID key)
- Использование Telegram Main Button
- Haptic feedback при успехе/ошибке
- Автоматическая очистка корзины после заказа

## Переменные окружения

```bash
# .env
VITE_API_URL=/api/v1
```

## Тестирование в Telegram

1. Создать бота через @BotFather
2. Получить токен
3. Настроить WebApp URL в @BotFather:
   - `/setmenubutton`
   - Web App URL: `https://your-domain.com`
4. Открыть бота и нажать кнопку

## Production Build

```bash
# Собрать
npm run build

# Файлы в dist/ готовы для деплоя
# Nginx будет отдавать их по /
```

## Интеграция с Backend

Frontend ожидает API на `/api/v1/*`

Nginx проксирует запросы:
```nginx
location /api/ {
    proxy_pass http://backend:8000;
}
```

## Зависимости

- **react** - UI библиотека
- **react-router-dom** - Роутинг
- **zustand** - State management
- **axios** - HTTP клиент
- **@twa-dev/sdk** - Telegram WebApp SDK
- **vite** - Bundler

## Поддержка

Для вопросов создавайте Issue в репозитории.
