import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { initTelegramApp } from './utils/telegram';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import './App.css';

function App() {
  useEffect(() => {
    // Initialize Telegram WebApp
    initTelegramApp();
  }, []);
  
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
