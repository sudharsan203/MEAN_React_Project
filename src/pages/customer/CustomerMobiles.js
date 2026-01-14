import React, { useState, useEffect } from 'react';
import { mobileAPI, cartAPI } from '../../services/api';
import Pagination from '../../components/Pagination';
import './Customer.css';

const CustomerMobiles = () => {
  const [mobiles, setMobiles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMobile, setSelectedMobile] = useState(null);

  useEffect(() => {
    fetchMobiles();
  }, [currentPage]);

  const fetchMobiles = async () => {
    setLoading(true);
    try {
      const response = await mobileAPI.getAll({ 
        page: currentPage, 
        limit: 12,
        search: searchTerm 
      });
      setMobiles(response.data.data || []);
      setTotalPages(response.data.pagination.totalPages || 1);
    } catch (error) {
      console.error('Failed to fetch mobiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (mobileId) => {
    try {
      await cartAPI.addItem({ mobileId, quantity: 1 });
      alert('Added to cart successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add to cart');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchMobiles();
  };

  const viewDetails = (mobile) => {
    setSelectedMobile(mobile);
  };

  if (loading) {
    return <div className="loading-container">Loading mobiles...</div>;
  }

  return (
    <div className="customer-mobiles">
      <h1>Browse Mobiles</h1>

      <div className="search-bar">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by brand or model..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="mobile-grid">
        {mobiles.map(mobile => (
          <div key={mobile._id} className="mobile-card">
            <div className="mobile-header">
              <h3>{mobile.brand}</h3>
              <p className="model">{mobile.model}</p>
            </div>
            
            <div className="mobile-body">
              <p className="price">₹{mobile.price}</p>
              <p className="stock">
                {Number(mobile.stock) > 0 ? (
                  <span className="in-stock">In Stock ({mobile.stock})</span>
                ) : (
                  <span className="out-of-stock">Out of Stock</span>
                )}
              </p>
              
              {mobile.specifications && (
                <div className="specs">
                  {mobile.specifications.ram && <span>RAM: {mobile.specifications.ram}</span>}
                  {mobile.specifications.storage && <span>Storage: {mobile.specifications.storage}</span>}
                </div>
              )}
            </div>
            
            <div className="mobile-actions">
              <button 
                onClick={() => viewDetails(mobile)}
                className="btn-view"
              >
                View Details
              </button>
              <button 
                onClick={() => addToCart(mobile._id)}
                className="btn-add-cart"
                disabled={mobile.stock === 0}
              >
                Add to Cart
              </button>
            </div>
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

      {/* Mobile Details Modal */}
      {selectedMobile && (
        <div className="modal-overlay" onClick={() => setSelectedMobile(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedMobile(null)}>×</button>
            <h2>{selectedMobile.brand} {selectedMobile.model}</h2>
            <p className="modal-price">₹{selectedMobile.price}</p>
            
            {selectedMobile.description && (
              <div className="modal-section">
                <h3>Description</h3>
                <p>{selectedMobile.description}</p>
              </div>
            )}
            
            {selectedMobile.specifications && (
              <div className="modal-section">
                <h3>Specifications</h3>
                <ul>
                  {selectedMobile.specifications.ram && <li>RAM: {selectedMobile.specifications.ram}</li>}
                  {selectedMobile.specifications.storage && <li>Storage: {selectedMobile.specifications.storage}</li>}
                  {selectedMobile.specifications.camera && <li>Camera: {selectedMobile.specifications.camera}</li>}
                  {selectedMobile.specifications.battery && <li>Battery: {selectedMobile.specifications.battery}</li>}
                  {selectedMobile.specifications.processor && <li>Processor: {selectedMobile.specifications.processor}</li>}
                </ul>
              </div>
            )}
            
            <button 
              onClick={() => addToCart(selectedMobile._id)}
              className="btn-add-cart"
              disabled={selectedMobile.stock === 0}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerMobiles;
