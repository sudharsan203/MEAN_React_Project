import React, { useState, useEffect } from 'react';
import { orderAPI } from '../../services/api';
import Pagination from '../../components/Pagination';
import './Customer.css';

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [currentPage]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getOrders({ 
        page: currentPage, 
        limit: 10 
      });
      console.log('Orders response:', response.data);
      setOrders(response.data.data || []);
      setTotalPages(response.data.pagination?.totalPages || 1);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const viewOrderDetails = async (orderId) => {
    try {
      const response = await orderAPI.getById(orderId);
      setSelectedOrder(response.data.data);
    } catch (error) {
      alert('Failed to load order details');
    }
  };

  if (loading) {
    return <div className="loading-container">Loading orders...</div>;
  }

  return (
    <div className="customer-orders">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-state">
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <>
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>Order #{order._id.substring(0, 8)}</h3>
                    <p className="order-date">
                      Placed on {(order.createdAt || order.orderDate) ? new Date(order.createdAt || order.orderDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                  <span className={`status-badge ${order.status}`}>
                    {order.status}
                  </span>
                </div>
                
                <div className="order-body">
                  <p>Items: {order.items?.length || 0}</p>
                  <p className="order-total">Total: ₹{order.totalAmount}</p>
                </div>
                
                <button 
                  onClick={() => viewOrderDetails(order._id)}
                  className="btn-view-details"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content order-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedOrder(null)}>×</button>
            
            <h2>Order Details</h2>
            <p className="order-id">Order ID: {selectedOrder._id}</p>
            
            <div className="modal-section">
              <h3>Status</h3>
              <span className={`status-badge ${selectedOrder.status}`}>
                {selectedOrder.status}
              </span>
            </div>
            
            <div className="modal-section">
              <h3>Order Items</h3>
              <div className="order-items-list">
                {selectedOrder.items?.map((item, index) => (
                  <div key={index} className="order-item">
                    <div>
                      <p><strong>{item.mobile?.brand} {item.mobile?.model}</strong></p>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                    <p className="item-price">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="modal-section">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Total Amount:</span>
                <span className="total-amount">₹{selectedOrder.totalAmount}</span>
              </div>
              <div className="summary-row">
                <span>Order Date:</span>
                <span>{(selectedOrder.createdAt || selectedOrder.orderDate) ? new Date(selectedOrder.createdAt || selectedOrder.orderDate).toLocaleString() : 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerOrders;
