import React, { useState } from 'react';

interface MainFormProps {
  onClose: (option: string) => void;
  initialOption: string;
}

function MainForm({ onClose, initialOption }: MainFormProps) {
  const [selectedThemeOption, setSelectedThemeOption] = useState(initialOption);

  const handleSubmit = () => {
    onClose(selectedThemeOption);
  };

  return (
    <>
      <div className='text-center mt-8 grow-2'>
        <h1 className="text-5xl anime-font">
          Игра в слова c LLM
        </h1>
      </div>
      <div className='text-center grow'>
        <a className="link link-info" onClick={()=>document.getElementById('modal_game_rules').showModal()}>Правила игры</a>
        <dialog id="modal_game_rules" className="modal">
          <div className="modal-box">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
            </form>
            <h3 className="py-4 font-bold underline text-3xl">Правила игры</h3>
            <p className="py-3">1. Назвать слово, начинающееся на последнюю букву другого слова.</p>
            <p className="py-3">2. Слово должно быть не меньше двух букв.</p>
            <p className="py-3">3. Если слово заканчивается на "й", "ъ", "ь" и "ы", то назвать слово на предпоследнюю букву.</p>
            <p className="py-3">4. Слова не должны повторяться.</p>
            <p className="py-3">5. Слова должны быть без ошибок.</p>
            <p className="py-3">6. Слово должно соответствовать выбранной теме.</p>
            <p className="py-3">7. Если у LLM закончится словарный запас, то Вы выиграете.</p>
            <p className="py-3">8. В любой момент можно закончить игру.</p>
            <p className="py-3">9. Наслаждайтесь процессом игры.</p>
          </div>
        </dialog>                          
      </div>
      <div className='text-center grow'>
        <div>Выбери тему</div>
        <div className="join">
          <input 
            className="join-item btn" 
            type="radio" 
            name="options" 
            aria-label="Города"
            checked={selectedThemeOption === "option1"}
            onChange={() => setSelectedThemeOption('option1')}   
          />
          <input 
            className="join-item btn" 
            type="radio" 
            name="options" 
            aria-label="Страны"
            checked={selectedThemeOption === "option2"}
            onChange={() => setSelectedThemeOption('option2')}  
          />
          <input 
            className="join-item btn" 
            type="radio" 
            name="options" 
            aria-label="Профессии"
            checked={selectedThemeOption === "option3"}
            onChange={() => setSelectedThemeOption('option3')}  
          />
          <input 
            className="join-item btn" 
            type="radio" 
            name="options" 
            aria-label="Животные"
            checked={selectedThemeOption === "option4"}
            onChange={() => setSelectedThemeOption('option4')}  
          />
          <input 
            className="join-item btn" 
            type="radio" 
            name="options" 
            aria-label="Фрукты"
            checked={selectedThemeOption === "option5"}
            onChange={() => setSelectedThemeOption('option5')}  
          />
          <input 
            className="join-item btn" 
            type="radio" 
            name="options" 
            aria-label="Овощи"
            checked={selectedThemeOption === "option6"}
            onChange={() => setSelectedThemeOption('option6')}  
          />
        </div>                    
      </div>
      <div className='text-center grow'>        
        <button className="btn btn-accent text-2xl" onClick={handleSubmit}>
          Начать игру
        </button>
      </div>
    </>
  )
}

export default MainForm