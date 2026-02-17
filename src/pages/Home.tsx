import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '@/types';
import { productsApi } from '@/api';
import ProductCard from '@/components/ProductCard';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    loadProducts();
  }, []);
  
  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productsApi.getProducts({ limit: 20 });
      setProducts(response.items);
      setNextCursor(response.next_cursor);
      setError(null);
    } catch (err) {
      console.error('Failed to load products:', err);
      setError('Не удалось загрузить товары');
    } finally {
      setLoading(false);
    }
  };
  
  const loadMore = async () => {
    if (!nextCursor || loadingMore) return;
    
    try {
      setLoadingMore(true);
      const response = await productsApi.getProducts({
        cursor: nextCursor,
        limit: 20,
      });
      setProducts([...products, ...response.items]);
      setNextCursor(response.next_cursor);
    } catch (err) {
      console.error('Failed to load more products:', err);
    } finally {
      setLoadingMore(false);
    }
  };
  
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadProducts();
      return;
    }
    
    try {
      setLoading(true);
      const response = await productsApi.searchProducts(searchQuery);
      setProducts(response.items);
      setNextCursor(null);
      setError(null);
    } catch (err) {
      console.error('Search failed:', err);
      setError('Ошибка поиска');
    } finally {
      setLoading(false);
    }
  };
  
  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };
  
  if (loading) {
    return (
      <div className="page">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-state-icon">⚠️</div>
          <div className="empty-state-text">{error}</div>
          <button className="btn btn-primary mt-2" onClick={loadProducts}>
            Повторить
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="page home-page">
      <div className="container">
        <div className="home-header">
          <h1 className="home-title">Товары</h1>
          
          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>
              🔍
            </button>
          </div>
        </div>
        
        {products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <div className="empty-state-text">
              {searchQuery ? 'Ничего не найдено' : 'Товары отсутствуют'}
            </div>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleProductClick(product.id)}
                />
              ))}
            </div>
            
            {nextCursor && (
              <div className="load-more-container">
                <button
                  className="btn btn-secondary"
                  onClick={loadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? 'Загрузка...' : 'Загрузить ещё'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
