# Используем официальный образ Node.js
FROM node:18-alpine

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install --production

# Копируем весь проект
COPY . .

# Открываем порт
EXPOSE 3000

# Переменная окружения для порта
ENV PORT=3000
ENV NODE_ENV=production

# Запускаем приложение
CMD ["npm", "start"]

