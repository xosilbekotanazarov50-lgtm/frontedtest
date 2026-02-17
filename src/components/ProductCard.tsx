import { useState } from 'react';
import { Product } from '@/types';
import { formatPrice } from '@/utils/format';
import { useCartStore } from '@/store/cartStore';
import { hapticFeedback } from '@/utils/telegram';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

const ProductCard = ({ product, onClick }: ProductCardProps) => {
  const [loading, setLoading] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  
  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (product.stock === 0) return;
    
    setLoading(true);
    hapticFeedback.light();
    
    try {
      await addItem(product, 1);
      hapticFeedback.success();
    } catch (error) {
      console.error('Failed to add to cart:', error);
      hapticFeedback.error();
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="product-card" onClick={onClick}>
      {product.image_url ? (
        <img
          src={product.image_url}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      ) : (
        <div className="product-image-placeholder">
          <span>📦</span>
        </div>
      )}
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        
        {product.description && (
          <p className="product-description">
            {product.description.length > 60
              ? `${product.description.substring(0, 60)}...`
              : product.description}
          </p>
        )}
        
        <div className="product-footer">
          <div className="product-price">
            {formatPrice(product.price)}
          </div>
          
          {product.stock > 0 ? (
            <button
              className="btn-add-to-cart"
              onClick={handleAddToCart}
              disabled={loading}
            >
              {loading ? '...' : '+ В корзину'}
            </button>
          ) : (
            <div className="product-out-of-stock">Нет в наличии</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
