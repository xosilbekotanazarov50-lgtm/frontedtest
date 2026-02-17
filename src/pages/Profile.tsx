import { useEffect, useState } from 'react';
import { Order } from '@/types';
import { ordersApi } from '@/api';
import { formatPrice, formatDate, formatOrderStatus } from '@/utils/format';
import { getTelegramUser } from '@/utils/telegram';
import './Profile.css';

const Profile = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const user = getTelegramUser();
  
  useEffect(() => {
    loadOrders();
  }, []);
  
  const loadOrders = async () => {
    try {
      const data = await ordersApi.getOrders();
      setOrders(data);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: '#ff9500',
      confirmed: '#34c759',
      processing: '#007aff',
      ready: '#5ac8fa',
      completed: '#30b0c7',
      cancelled: '#ff3b30',
      refunded: '#af52de',
    };
    return colors[status] || '#999';
  };
  
  return (
    <div className="page profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.first_name?.[0] || '👤'}
          </div>
          <div className="profile-info">
            <h1 className="profile-name">
              {user?.first_name} {user?.last_name || ''}
            </h1>
            {user?.username && (
              <div className="profile-username">@{user.username}</div>
            )}
          </div>
        </div>
        
        <div className="orders-section">
          <h2 className="section-title">История заказов</h2>
          
          {loading ? (
            <div className="loading">
              <div className="spinner" />
            </div>
          ) : orders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <div className="empty-state-text">Заказы отсутствуют</div>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-number">Заказ #{order.id}</div>
                    <div
                      className="order-status"
                      style={{ color: getStatusColor(order.status) }}
                    >
                      {formatOrderStatus(order.status)}
                    </div>
                  </div>
                  
                  <div className="order-items">
                    {order.items.map((item) => (
                      <div key={item.id} className="order-item">
                        <span className="order-item-name">
                          {item.product_name} × {item.quantity}
                        </span>
                        <span className="order-item-price">
                          {formatPrice(item.price_snapshot * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="order-footer">
                    <div className="order-date">{formatDate(order.created_at)}</div>
                    <div className="order-total">
                      Итого: {formatPrice(order.total_price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
