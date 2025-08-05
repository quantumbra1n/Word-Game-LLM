import { Routes, Route } from 'react-router-dom';

// Импорт страниц
import MainPage from './pages/MainPage';


function App() {

  return (
    <>
      <div className="App">
        <Routes>
          <Route path="/" element={<MainPage />} />
        </Routes>
      </div>
    </>
  )
}

export default App
