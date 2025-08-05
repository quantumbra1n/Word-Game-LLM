import { useState } from 'react'

// Импорт компонентов
import MainForm from '../components/MainForm';
import GameForm from '../components/GameForm';

function MainPage() {
  const [mainShow, setMainShow] = useState(true); // Показ начальной формы
  const [gameShow, setGameShow] = useState(false);  // Показ формы процесса игры
  const [selectedThemeOption, setSelectedThemeOption] = useState('option1'); // Опция по умолчанию

  const handleCloseMain = (option: string) => {
    setSelectedThemeOption(option); // Сохраняем выбранную опцию
    setMainShow(false);
    setGameShow(true);
  };

  const handleCloseGame = () => {
    setGameShow(false);
    setMainShow(true);
  };

  return (
    <>
      <div className='flex flex-col h-screen justify-between sitdown-font text-xl'>
        {/* Первое заполнение */}
        <div className='grow-2'></div>
        {/* Второе заполнение */}
        <div className='flex flex-row grow'>
          <div className='grow-4'></div>
          <div className='flex flex-col justify-center bg-gray-200 rounded-md items-center grow'>
            {/* Начальная форма с выбором параметров игры */}
            {mainShow && ( 
              <MainForm 
              onClose={handleCloseMain}
              initialOption={selectedThemeOption} 
              /> 
            )}
            {/* Форма процесса игры */}
            {gameShow && ( 
              <GameForm 
              onClose={handleCloseGame}
              selectedThemeOption={selectedThemeOption} 
               />
            )}
          </div>
          <div className='grow-4'></div>
         </div>
         {/* Третье заполнение */}
         <div className='grow-3'></div>
      </div>
    </>
  )
}

export default MainPage
