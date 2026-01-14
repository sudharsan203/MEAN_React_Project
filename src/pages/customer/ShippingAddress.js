import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI, cartAPI, authAPI } from '../../services/api';
import './Customer.css';

const ShippingAddress = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  });

  useEffect(() => {
    fetchSavedAddresses();
  }, []);

  const fetchSavedAddresses = async () => {
    try {
      const response = await authAPI.getAddresses();
      setSavedAddresses(response.data.data || []);
      
      // Auto-select first address if exists
      if (response.data.data && response.data.data.length > 0) {
        setSelectedAddressId(response.data.data[0].id);
      } else {
        setShowNewAddressForm(true);
      }
    } catch (error) {
      console.error('Failed to fetch addresses:', error);
      setShowNewAddressForm(true);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddressSelect = (addressId) => {
    setSelectedAddressId(addressId);
    setShowNewAddressForm(false);
  };

  const saveAndUseNewAddress = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.fullName || !formData.phoneNumber || !formData.addressLine1 || 
        !formData.city || !formData.state || !formData.pincode) {
      alert('Please fill all required fields');
      return;
    }

    // Validate phone number (10 digits)
    if (!/^\d{10}$/.test(formData.phoneNumber)) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }

    // Validate pincode (6 digits)
    if (!/^\d{6}$/.test(formData.pincode)) {
      alert('Please enter a valid 6-digit pincode');
      return;
    }

    setLoading(true);

    try {
      // Save the address
      const response = await authAPI.addAddress(formData);
      
      // Add to saved addresses list
      setSavedAddresses([...savedAddresses, response.data.data]);
      
      // Place order with new address
      await placeOrderWithAddress(formData);
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to save address');
      setLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this address?')) {
      return;
    }

    try {
      await authAPI.deleteAddress(addressId);
      const updatedAddresses = savedAddresses.filter(addr => addr.id !== addressId);
      setSavedAddresses(updatedAddresses);
      
      if (selectedAddressId === addressId) {
        setSelectedAddressId(updatedAddresses.length > 0 ? updatedAddresses[0].id : null);
        if (updatedAddresses.length === 0) {
          setShowNewAddressForm(true);
        }
      }
    } catch (error) {
      alert('Failed to delete address');
    }
  };

  const placeOrderWithAddress = async (address) => {
    try {
      // Format the shipping address
      const shippingAddress = `${address.fullName}, ${address.phoneNumber}, ${address.addressLine1}${address.addressLine2 ? ', ' + address.addressLine2 : ''}, ${address.city}, ${address.state} - ${address.pincode}${address.landmark ? ', Landmark: ' + address.landmark : ''}`;

      // Place the order
      await orderAPI.create({
        shippingAddress: shippingAddress
      });

      // Clear the cart
      await cartAPI.clearCart();

      alert('Order placed successfully!');
      navigate('/customer/orders');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId && !showNewAddressForm) {
      alert('Please select an address');
      return;
    }

    if (selectedAddressId) {
      setLoading(true);
      const selectedAddress = savedAddresses.find(addr => addr.id === selectedAddressId);
      await placeOrderWithAddress(selectedAddress);
    }
  };

  return (
    <div className="shipping-address-page">
      <div className="address-container">
        <h1>Shipping Address</h1>
        <p className="subtitle">Select or add a delivery address</p>

        {/* Saved Addresses */}
        {savedAddresses.length > 0 && (
          <div className="saved-addresses">
            <h2>Saved Addresses</h2>
            <div className="addresses-list">
              {savedAddresses.map(address => (
                <div 
                  key={address.id} 
                  className={`address-card ${selectedAddressId === address.id ? 'selected' : ''}`}
                  onClick={() => handleAddressSelect(address.id)}
                >
                  <div className="address-content">
                    <h3>{address.fullName}</h3>
                    <p>{address.phoneNumber}</p>
                    <p>{address.addressLine1}</p>
                    {address.addressLine2 && <p>{address.addressLine2}</p>}
                    <p>{address.city}, {address.state} - {address.pincode}</p>
                    {address.landmark && <p>Landmark: {address.landmark}</p>}
                  </div>
                  <button 
                    className="btn-delete-address"
                    onClick={(e) => handleDeleteAddress(address.id, e)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            
            <button 
              className="btn-add-new-address"
              onClick={() => setShowNewAddressForm(!showNewAddressForm)}
            >
              {showNewAddressForm ? 'Cancel' : '+ Add New Address'}
            </button>
          </div>
        )}

        {/* New Address Form */}
        {showNewAddressForm && (
          <div className="new-address-section">
            <h2>{savedAddresses.length > 0 ? 'Add New Address' : 'Enter Shipping Address'}</h2>
            <form onSubmit={saveAndUseNewAddress} className="address-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phoneNumber">Phone Number *</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength="10"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="addressLine1">Address Line 1 *</label>
                <input
                  type="text"
                  id="addressLine1"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  placeholder="House No., Building Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="addressLine2">Address Line 2</label>
                <input
                  type="text"
                  id="addressLine2"
                  name="addressLine2"
                  value={formData.addressLine2}
                  onChange={handleChange}
                  placeholder="Road name, Area, Colony"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="state">State *</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter your state"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pincode">Pincode *</label>
                  <input
                    type="text"
                    id="pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength="6"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="landmark">Landmark (Optional)</label>
                  <input
                    type="text"
                    id="landmark"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  onClick={() => navigate('/customer/cart')}
                  className="btn-secondary"
                >
                  Back to Cart
                </button>
                <button 
                  type="submit" 
                  className="btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Save & Place Order'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Place Order Button for Saved Address */}
        {!showNewAddressForm && selectedAddressId && (
          <div className="form-actions">
            <button 
              type="button" 
              onClick={() => navigate('/customer/cart')}
              className="btn-secondary"
            >
              Back to Cart
            </button>
            <button 
              onClick={handlePlaceOrder}
              className="btn-primary"
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShippingAddress;
