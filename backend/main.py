from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from langchain_ollama.llms import OllamaLLM
from fastapi.middleware.cors import CORSMiddleware
import uvicorn


# Модель для входных данных (JSON)
class PromptRequest(BaseModel):
    prompt: str
    theme: str


app = FastAPI()


# Разрешаем CORS (настройте под свои нужды)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Для теста разрешаем все домены
    allow_methods=["*"],
    allow_headers=["*"],
)


# Загрузим локальную модель
llm_local = OllamaLLM(model="gemma3:12b", temperature=0.1)


# Эндпоинт для запросов к LLM
@app.post("/generate/")
async def generate_text(request: PromptRequest):
    try:
        prompt = (f"Я с тобой играю в игру в слова. "
                  f"Я называю своё слово: {request.prompt}. "
                  f"Если моё слово меньше двух букв - отвечай 'Неправильно'. "
                  f"Если моё слово повторяется в нашей игре - отвечай 'Неправильно'. "
                  f"Если моё слово написано с ошибками - отвечай 'Неправильно'. "
                  f"Если моё слово не соответствует {request.theme} - отвечай 'Неправильно'. "
                  f"Твоё слово не должно быть меньше двух букв. "
                  f"Твоё слово не должно повторяться в нашей игре. "
                  f"Твоё слово не должно быть написано с ошибками. "
                  f"Твоё слово должно начинаться на последнюю букву моего слова."
                  f"или на предпоследнюю, если последняя буква - 'й', 'ъ', 'ь' или 'ы'. "
                  f"Если моё слово {request.prompt} - пустое, то называй любое твоё слово на тему {request.theme}"
                  f"Теперь назови на моё слово {request.prompt} только одно твоё слово на тему {request.theme} и без лишних слов: ")

        # Отправляем промпт в модель
        response = llm_local.invoke(prompt)

        # Возвращаем ответ в JSON
        return {"response": response.strip()}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":

    # Запускаем сервер
    uvicorn.run(app, host="127.0.0.1", port=8000)
