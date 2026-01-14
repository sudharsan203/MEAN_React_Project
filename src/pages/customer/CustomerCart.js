import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI, orderAPI } from '../../services/api';
import './Customer.css';

const CustomerCart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await cartAPI.getCart();
      setCart(response.data.data);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (mobileId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      await cartAPI.updateItem(mobileId, newQuantity);
      fetchCart();
    } catch (error) {
      alert('Failed to update quantity');
    }
  };

  const removeItem = async (mobileId) => {
    try {
      await cartAPI.removeItem(mobileId);
      fetchCart();
    } catch (error) {
      alert('Failed to remove item');
    }
  };

  const checkout = () => {
    navigate('/customer/shipping');
  };

  if (loading) {
    return <div className="loading-container">Loading cart...</div>;
  }

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add some items to get started!</p>
        <button onClick={() => navigate('/customer/mobiles')} className="btn-primary">
          Browse Mobiles
        </button>
      </div>
    );
  }

  return (
    <div className="customer-cart">
      <h1>Shopping Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.mobile._id} className="cart-item">
              <div className="item-info">
                <h3>{item.mobile.brand} {item.mobile.model}</h3>
                <p className="item-price">₹{item.mobile.price}</p>
              </div>
              
              <div className="item-controls">
                <div className="quantity-controls">
                  <button 
                    onClick={() => updateQuantity(item.mobile._id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.mobile._id, item.quantity + 1)}
                    disabled={item.quantity >= item.mobile.stock}
                  >
                    +
                  </button>
                </div>
                
                <p className="item-total">
                  Subtotal: ₹{(item.mobile.price * item.quantity).toFixed(2)}
                </p>
                
                <button 
                  onClick={() => removeItem(item.mobile._id)}
                  className="btn-remove"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Items:</span>
            <span>{cart.items.length}</span>
          </div>
          <div className="summary-row">
            <span>Total Quantity:</span>
            <span>{cart.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>
          <div className="summary-row total">
            <span>Total Amount:</span>
            <span>₹{cart.items.reduce((sum, item) => sum + (item.mobile.price * item.quantity), 0).toFixed(2)}</span>
          </div>
          
          <button onClick={checkout} className="btn-checkout">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerCart;
