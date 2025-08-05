# Игра в слова с LLM

Web-приложение для игры в слова с локально запущенной большой языковой моделью.

## Используемые технологии

### Frontend

- Node.js
- Vite
- React
- TypeScript
- TailwindCSS
- daysiUI

### Backend

- Python
- FastAPI
- Uvicorn
- Langchain
- Pydantic

### Ollama

- Gemma3 12B.

## Порядок запуска

### Startup Ollama

Установить Ollama на соответствующую операционную систему <https://ollama.com/download>.

Установка LLM-модели:

```cmd
ollama run gemma3:12b
```

### Startup frontend

Установка зависимостей для клиентской части:

```cmd
cd ./frontend
npm i
```

Запуск клиентской части:

```cmd
npm run dev
```

### Startup backend

Установка зависимостей для серверной части:

```cmd
cd ./backend
pip install -r requirements.txt
```

Запуск серверной части:

```cmd
python main.py
```

Открываем приложение по ссылке <http://127.0.0.1:5173>.

## Скриншоты приложения

### Начальное окно

![alt text](./samples/1.png)

### Окно с правилами игры

![alt text](./samples/2.png)

### Окно игры

#### Выбор первого хода

![alt text](./samples/3.png)

#### Ввод слова

![alt text](./samples/4.png)

#### Обработка слова большой языковой моделью

![alt text](./samples/5.png)

#### Ответ от большой языковой модели

![alt text](./samples/6.png)
