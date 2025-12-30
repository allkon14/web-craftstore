# CraftStore

Онлайн-магазин товаров для рукоделия с минималистичным дизайном, адаптивной версткой и поддержкой темной/светлой темы.

#### 1. Структура файлов
```
web-craftstore/
├── frontend/
│   ├── html/
│   │   ├── index.html          # Главная страница
│   │   ├── catalog.html        # Каталог товаров
│   │   ├── product.html        # Страница товара
│   │   ├── cart.html           # Корзина
│   │   └── contact.html        # Контакты (с формой)
│   ├── css/
│   │   ├── styles.css          # Основные стили
│   │   ├── theme.css           # Темы (светлая/темная)
│   │   └── responsive.css      # Адаптивность
│   ├── js/
│   │   ├── main.js             # Основная логика
│   │   ├── api.js              # API-запросы
│   │   ├── theme.js            # Переключение темы
│   │   └── validation.js       # Валидация форм
│   └── assets/
│       └── images/             # Изображения товаров
├── backend/
│   ├── server.js               # Express сервер
│   ├── routes/
│   │   └── api.js              # API маршруты
│   ├── models/
│   │   └── product.js          # Модель товара
│   └── data/
│       └── products.json       # Данные о товарах
├── docker-compose.yml          # Docker конфигурация (опционально)
├── Dockerfile                  # Docker образ (опционально)
├── package.json
└── README.md
```

## 📝 Требования к проекту

✅ **HTML:** 3-5 страниц с семантической разметкой  
✅ **CSS:** Адаптивный дизайн, темная/светлая тема, минималистичный стиль  
✅ **JavaScript:** Интерактивность, загрузка данных, валидация форм  
✅ **Backend:** Node.js с 4 API методами (GET, POST, PUT, DELETE)  
✅ **Сборка:** Корректная сборка через npm или Docker  
✅ **Навигация:** Интуитивная навигация между страницами  
✅ **Формы:** Минимум одна форма с валидацией  
✅ **Валидация:** Все формы должны валидироваться  

---

## 🚀 Cтарт

### Вариант 1: Запуск через npm (рекомендуется)

#### Шаг 1: Установка зависимостей

```bash
# Установка всех необходимых пакетов
npm install
```

Это установит:
- `express` - веб-фреймворк для Node.js
- `cors` - middleware для обработки CORS запросов

#### Шаг 2: Запуск сервера

```bash
# Запуск бэкенда (сервер на http://localhost:3000)
npm start
```

Вы увидите сообщение:
```
Server is running on http://localhost:3000
API available at http://localhost:3000/api
```

#### Шаг 3: Открытие приложения

После запуска сервера откройте в браузере:

**Главная страница:**
```
http://localhost:3000/html/index.html
```

**Другие страницы:**
- Каталог: `http://localhost:3000/html/catalog.html`
- Корзина: `http://localhost:3000/html/cart.html`
- Контакты: `http://localhost:3000/html/contact.html`
- Товар: `http://localhost:3000/html/product.html?id=1`

---

### Вариант 2: Запуск через Docker

#### Требования
- Установленный Docker
- Установленный Docker Compose (опционально, но рекомендуется)

#### Шаг 1: Сборка Docker образа

```bash
# Сборка образа
docker build -t craftstore-app .
```

#### Шаг 2: Запуск через Docker Compose (рекомендуется)

```bash
# Запуск контейнера
docker-compose up -d

# Просмотр логов
docker-compose logs -f

# Остановка контейнера
docker-compose down
```

#### Шаг 3: Запуск через Docker (без Compose)

```bash
# Запуск контейнера
docker run -d \
  --name craftstore-app \
  -p 3000:3000 \
  -v $(pwd)/backend/data:/app/backend/data \
  -v $(pwd)/frontend:/app/frontend \
  craftstore-app

# Просмотр логов
docker logs -f craftstore-app

# Остановка контейнера
docker stop craftstore-app
docker rm craftstore-app
```

