import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Category, Product } from '@/types';
import { categoriesApi, productsApi } from '@/api';
import ProductCard from '@/components/ProductCard';
import './Categories.css';

const Categories = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadCategories();
  }, []);
  
  useEffect(() => {
    if (selectedCategory !== null) {
      loadProducts(selectedCategory);
    }
  }, [selectedCategory]);
  
  const loadCategories = async () => {
    try {
      const data = await categoriesApi.getCategories();
      setCategories(data);
      
      if (data.length > 0) {
        setSelectedCategory(data[0].id);
      }
    } catch (error) {
      console.error('Failed to load categories:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const loadProducts = async (categoryId: number) => {
    try {
      setLoading(true);
      const response = await productsApi.getProducts({
        category_id: categoryId,
        limit: 50,
      });
      setProducts(response.items);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };
  
  if (loading && categories.length === 0) {
    return (
      <div className="page">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }
  
  if (categories.length === 0) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-state-icon">📂</div>
          <div className="empty-state-text">Категории отсутствуют</div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="page categories-page">
      <div className="container">
        <h1 className="categories-title">Категории</h1>
        
        <div className="categories-tabs">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        {loading ? (
          <div className="loading">
            <div className="spinner" />
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <div className="empty-state-text">Товары отсутствуют</div>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => handleProductClick(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
