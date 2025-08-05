FROM node:22.17.1-alpine3.20

WORKDIR /app

# Установка зависимостей
COPY package*.json ./
RUN npm install

# Копирование исходников
COPY . .

# Сборка проекта
RUN npm run build

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]