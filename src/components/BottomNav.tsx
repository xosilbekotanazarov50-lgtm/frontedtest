import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';

const BottomNav = () => {
  const location = useLocation();
  const totalItems = useCartStore((state) => state.total_items);
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
        <span className="nav-item-icon">🏠</span>
        <span className="nav-item-label">Главная</span>
      </Link>
      
      <Link to="/categories" className={`nav-item ${isActive('/categories') ? 'active' : ''}`}>
        <span className="nav-item-icon">📂</span>
        <span className="nav-item-label">Категории</span>
      </Link>
      
      <Link to="/cart" className={`nav-item ${isActive('/cart') ? 'active' : ''}`}>
        <span className="nav-item-icon">🛒</span>
        <span className="nav-item-label">Корзина</span>
        {totalItems > 0 && (
          <span className="nav-item-badge">{totalItems}</span>
        )}
      </Link>
      
      <Link to="/profile" className={`nav-item ${isActive('/profile') ? 'active' : ''}`}>
        <span className="nav-item-icon">👤</span>
        <span className="nav-item-label">Профиль</span>
      </Link>
    </nav>
  );
};

export default BottomNav;
