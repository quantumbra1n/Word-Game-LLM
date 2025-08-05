import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';


interface GameComponentProps {
  onClose: () => void;
  selectedThemeOption: string | null;
}


function GameForm({ onClose, selectedThemeOption }: GameComponentProps) {
  const [activePlayer, setActivePlayer] = useState<'user' | 'robot' | null>(null);
  const [inputValue, setInputValue] = useState(''); // Слово пользователя
  const [activePlayerShow, setActivePlayerShow] = useState(true); // Показ формы "Кто первый называет слово?"
  const [timer, setTimer] = useState({ minutes: 0, seconds: 0, milliseconds: 0 });
  const [frozenTimer, setFrozenTimer] = useState<{ minutes: number; seconds: number; milliseconds: number } | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const [robotAnswer, setRobotAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
 

  const getOptionText = () => {      
    switch(selectedThemeOption) {
        case 'option1': return 'Города';
        case 'option2': return 'Страны';
        case 'option3': return 'Профессии';
        case 'option4': return 'Животные';
        case 'option5': return 'Фрукты';
        case 'option6': return 'Овощи';
        default: return 'Опция не выбрана';
    }
  };


  // Запуск таймера
  const startTimer = () => {
    resetTimer();
    setIsLoading(true);
    startTimeRef.current = Date.now();
  
    const updateTimer = () => {
      if (!startTimeRef.current) return;
    
        const elapsed = Date.now() - startTimeRef.current;
        setTimer({
          minutes: Math.floor(elapsed / 60000),
          seconds: Math.floor((elapsed % 60000) / 1000),
          milliseconds: Math.floor((elapsed % 1000) / 10)
        });
    
      animationFrameRef.current = requestAnimationFrame(updateTimer);
      };
  
      animationFrameRef.current = requestAnimationFrame(updateTimer);
  };

  
  // Заморозка таймера
  const freezeTimer = () => {
    if (!startTimeRef.current) return;
    
    // Вычисляем время непосредственно в момент заморозки
    const elapsed = Date.now() - startTimeRef.current;
    const frozenTime = {
      minutes: Math.floor(elapsed / 60000),
      seconds: Math.floor((elapsed % 60000) / 1000),
      milliseconds: Math.floor((elapsed % 1000) / 10)
    };

    console.log('Замораживаем таймер:', frozenTime);

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    setFrozenTimer(frozenTime);
    setIsLoading(false);
  };


  // Полный сброс таймера
  const resetTimer = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    setTimer({ minutes: 0, seconds: 0, milliseconds: 0 });
    setFrozenTimer(null);
    setIsLoading(false);
    startTimeRef.current = null;
  };

  const formatTime = ({ minutes, seconds, milliseconds }: { 
    minutes: number; 
    seconds: number; 
    milliseconds: number 
  }) => {
    return `${minutes.toString().padStart(2, '0')}м.${seconds.toString().padStart(2, '0')}с.${milliseconds.toString().padStart(2, '0')}мс.`;
  };

  
  // Ход робота
  const handleRobotTurn = async () => {
    try {
      startTimer(); // Запускаем таймер
      setIsLoading(true);
      const response = await axios.post('http://127.0.0.1:8000/generate/', {
        prompt: '', // Пустой промпт для первого хода
        theme: getOptionText()
      });
      
      setRobotAnswer(response.data.response);
      freezeTimer(); // Замораживаем таймер
      setIsLoading(false);
    } catch (error) {
      console.error('Ошибка:', error);
      setRobotAnswer('Ошибка получения ответа');
      resetTimer();
      setIsLoading(false);
    }
  };


  // Обработчик выбора игрока
  const handlePlayerSelect = (player: 'user' | 'robot') => {
    setActivePlayer(player);
    setActivePlayerShow(false);
    setRobotAnswer(null);
    
    if (player === 'robot') {
      // Робот начинает первым
      handleRobotTurn();
    }
  };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.value.includes(' ')) {
        setInputValue(e.target.value);
      }
    };


  // Обработчик кнопки "Назвать"    
  const handleSubmit = async () => {
    if (!inputValue.trim()) return;
    
    try {
      setIsLoading(true);
      startTimer();
      
      const response = await axios.post('http://127.0.0.1:8000/generate/', {
        prompt: inputValue,
        theme: getOptionText()
      });
      
      setRobotAnswer(response.data.response);
      freezeTimer();
      setInputValue('');
      setIsLoading(false);
    } catch (error) {
      console.error('Ошибка:', error);
      setRobotAnswer('Ошибка получения ответа');
      resetTimer();
      setIsLoading(false);
    }
  };


  // Кнопка "Очистить"
  const handleClear = () => {
      setInputValue('');
  };


  // Кнопка "Закончить игру"
  const handleEndGame = () => {
      // Логика завершения игры
      onClose();
  };


  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

    
  return (
    <>
      <div className="flex w-full flex-col">
        <div className='flex flex-row justify-evenly text-center border-1'>
            <div className='border-1 w-full'>Тема: {getOptionText()}</div> 
            <div className='border-1 w-full'>🤖 Gemma-3</div>
            <div className='border-1 w-full'>
                {(isLoading || frozenTimer) && (
          <div className="">
            {isLoading ? (
          <div>⏱️ {formatTime(timer)}</div>
        ) : frozenTimer ? (
          <div>⏱️ {formatTime(frozenTimer)}</div>
        ) : null}
          </div>
        )}
            </div>
        </div>
        <div className="card bg-base-300 rounded-box grid h-40 place-items-center">
            {activePlayerShow && (
            <div className='flex flex-col text-xl'>
                <div className='mb-2'>Кто первый называет слово?</div>
                <button 
                    className='btn text-xl mb-2'
                    onClick={() => handlePlayerSelect('user')}
                    disabled={activePlayer === 'user'}
                >Я</button> 
                <button 
                    className='btn text-2xl'
                    onClick={() => handlePlayerSelect('robot')}
                    disabled={activePlayer === 'robot'}
                >🤖</button>
            </div>
            )}
            {!activePlayerShow && (
            <div className='flex flex-col text-xl'>
                <div className='mb-2'></div>
                <div className='mb-2'>🤖 
                    {activePlayer === 'robot' && !robotAnswer && isLoading && (
                      <span className="loading loading-spinner text-info"></span>
                    )}
                    {robotAnswer && (
                      '💬 ' + robotAnswer
                    )}
                    {activePlayer === 'user' && !robotAnswer &&(
                      <span>💬 Жду твоего слова</span>
                    )}                  
                </div>
                <div className='mt-2'></div>
            </div>
            )}
        </div>
        <div className="divider">VS</div>
        <div className="card bg-base-300 rounded-box grid h-60 place-items-center">
            <div className='text-center w-1/2'>
                <input 
                    type="text" 
                    placeholder="Введи слово" 
                    className="input input-info text-center text-xl w-full mb-4 mt-4"
                    value={inputValue}
                    onChange={handleInputChange}
                    disabled={!activePlayer || activePlayer === 'robot'} 
                />
                <button 
                    className='btn btn-accent text-xl w-full mb-4' 
                    onClick={handleSubmit}
                    disabled={!activePlayer || activePlayer === 'robot' || !inputValue.trim()}
                >Назвать</button>
                <button 
                    className='btn btn-outline text-xl w-full mb-4' 
                    onClick={handleClear}
                    disabled={!inputValue}
                >Очистить</button>
                <button 
                    className='btn btn-outline btn-error text-xl w-full mb-4' 
                    onClick={handleEndGame}
                >Закончить игру</button>
            </div>  
        </div>
      </div>
    </>
  )
}

export default GameForm