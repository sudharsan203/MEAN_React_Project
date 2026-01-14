import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import Pagination from '../../components/Pagination';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMobiles: 0,
    totalOrders: 0,
    pendingOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [usersRes, mobilesRes, ordersRes] = await Promise.all([
        adminAPI.users.getAll({ limit: 1 }),
        adminAPI.mobiles.getAll({ limit: 1 }),
        adminAPI.orders.getAll({ limit: 5, page: 1 }),
      ]);

      setStats({
        totalUsers: usersRes.data.pagination?.total || 0,
        totalMobiles: mobilesRes.data.pagination?.total || 0,
        totalOrders: ordersRes.data.pagination?.total || 0,
        pendingOrders: ordersRes.data.data?.filter(o => o.status === 'pending').length || 0,
      });

      setRecentOrders(ordersRes.data.data || []);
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
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
          <Link to="/admin/users">View All</Link>
        </div>

        <div className="stat-card">
          <h3>Total Mobiles</h3>
          <p className="stat-number">{stats.totalMobiles}</p>
          <Link to="/admin/mobiles">Manage</Link>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">{stats.totalOrders}</p>
          <Link to="/admin/orders">View All</Link>
        </div>

        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p className="stat-number">{stats.pendingOrders}</p>
          <Link to="/admin/orders">Process</Link>
        </div>
      </div>

      <div className="quick-links">
        <h2>Quick Actions</h2>
        <div className="links-grid">
          <Link to="/admin/users" className="quick-link-btn">Manage Users</Link>
          <Link to="/admin/mobiles" className="quick-link-btn">Manage Mobiles</Link>
          <Link to="/admin/orders" className="quick-link-btn">Manage Orders</Link>
          <Link to="/admin/mobiles/new" className="quick-link-btn">Add New Mobile</Link>
        </div>
      </div>

      <div className="recent-orders">
        <h2>Recent Orders</h2>
        {recentOrders.length > 0 ? (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order._id}>
                  <td>{order._id.substring(0, 8)}...</td>
                  <td>{order.user?.name || 'N/A'}</td>
                  <td>${order.totalAmount}</td>
                  <td>
                    <span className={`status-badge ${order.status}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No orders yet</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
