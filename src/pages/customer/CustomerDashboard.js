import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Customer.css';

const CustomerDashboard = () => {
  const [recentOrders, setRecentOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await orderAPI.getOrders({ limit: 5, page: 1 });
      const orders = response.data.data || [];
      
      setRecentOrders(orders);
      setStats({
        totalOrders: response.data.pagination?.total || 0,
        pendingOrders: orders.filter(o => o.status === 'pending').length,
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-container">Loading dashboard...</div>;
  }

  return (
    <div className="customer-dashboard">
      <div className="welcome-section">
        <h1>Welcome, {user?.name}!</h1>
        <p>Browse our collection of mobile phones and place your orders</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">{stats.totalOrders}</p>
          <Link to="/customer/orders">View All</Link>
        </div>

        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p className="stat-number">{stats.pendingOrders}</p>
          <Link to="/customer/orders">Track Orders</Link>
        </div>

        <div className="stat-card">
          <h3>Shop Mobiles</h3>
          <p className="stat-icon">📱</p>
          <Link to="/customer/mobiles">Browse Now</Link>
        </div>

        <div className="stat-card">
          <h3>Shopping Cart</h3>
          <p className="stat-icon">🛒</p>
          <Link to="/customer/cart">View Cart</Link>
        </div>
      </div>

      <div className="quick-links">
        <h2>Quick Actions</h2>
        <div className="links-grid">
          <Link to="/customer/mobiles" className="quick-link-btn">Browse Mobiles</Link>
          <Link to="/customer/cart" className="quick-link-btn">View Cart</Link>
          <Link to="/customer/orders" className="quick-link-btn">My Orders</Link>
          <Link to="/profile" className="quick-link-btn">My Profile</Link>
        </div>
      </div>

      {recentOrders.length > 0 && (
        <div className="recent-orders">
          <h2>Recent Orders</h2>
          <div className="orders-list">
            {recentOrders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <span className="order-id">Order #{order._id.substring(0, 8)}</span>
                  <span className={`status-badge ${order.status}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-details">
                  <p>Items: {order.items?.length || 0}</p>
                  <p>Total: ₹{order.totalAmount}</p>
                  <p>Date: {(order.createdAt || order.orderDate) ? new Date(order.createdAt || order.orderDate).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
