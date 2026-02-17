import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { ordersApi } from '@/api';
import { formatPrice, generateUUID } from '@/utils/format';
import { hapticFeedback, mainButton, showConfirm } from '@/utils/telegram';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { items, total_items, total_price, loading, fetchCart, updateQuantity, clearCart } = useCartStore();
  const [creating, setCreating] = useState(false);
  
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);
  
  useEffect(() => {
    // Show/hide main button based on cart
    if (items.length > 0 && !creating) {
      mainButton.show('Оформить заказ', handleCheckout);
    } else {
      mainButton.hide();
    }
    
    return () => {
      mainButton.hide();
    };
  }, [items, creating]);
  
  const handleQuantityChange = async (productId: number, newQuantity: number) => {
    hapticFeedback.light();
    
    try {
      await updateQuantity(productId, newQuantity);
    } catch (error) {
      console.error('Failed to update quantity:', error);
      hapticFeedback.error();
    }
  };
  
  const handleCheckout = async () => {
    const confirmed = await showConfirm(
      `Подтвердить заказ на сумму ${formatPrice(total_price)}?`
    );
    
    if (!confirmed) return;
    
    setCreating(true);
    mainButton.showProgress();
    hapticFeedback.medium();
    
    try {
      const idempotencyKey = generateUUID();
      
      await ordersApi.createOrder({
        idempotency_key: idempotencyKey,
        items: items.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        })),
      });
      
      hapticFeedback.success();
      await clearCart();
      
      navigate('/profile');
    } catch (error: any) {
      console.error('Failed to create order:', error);
      hapticFeedback.error();
      
      const errorMessage = error.response?.data?.detail || 'Ошибка при оформлении заказа';
      alert(errorMessage);
    } finally {
      setCreating(false);
      mainButton.hideProgress();
    }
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
  
  if (items.length === 0) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <div className="empty-state-text">Корзина пуста</div>
          <button className="btn btn-primary mt-2" onClick={() => navigate('/')}>
            Перейти к покупкам
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="page cart-page">
      <div className="container">
        <h1 className="cart-title">Корзина</h1>
        
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.product.id} className="cart-item">
              {item.product.image_url ? (
                <img
                  src={item.product.image_url}
                  alt={item.product.name}
                  className="cart-item-image"
                />
              ) : (
                <div className="cart-item-image-placeholder">📦</div>
              )}
              
              <div className="cart-item-info">
                <h3 className="cart-item-name">{item.product.name}</h3>
                <div className="cart-item-price">{formatPrice(item.product.price)}</div>
                
                <div className="cart-item-quantity">
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div className="cart-item-total">
                {formatPrice(item.product.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>
        
        <div className="cart-summary">
          <div className="summary-row">
            <span className="summary-label">Товаров:</span>
            <span className="summary-value">{total_items}</span>
          </div>
          
          <div className="summary-row summary-total">
            <span className="summary-label">Итого:</span>
            <span className="summary-value">{formatPrice(total_price)}</span>
          </div>
        </div>
        
        {/* Space for Main Button */}
        <div style={{ height: '60px' }} />
      </div>
    </div>
  );
};

export default Cart;
