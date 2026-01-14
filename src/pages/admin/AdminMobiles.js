import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import Pagination from '../../components/Pagination';
import './Admin.css';

const AdminMobiles = () => {
  const [mobiles, setMobiles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchMobiles();
  }, [currentPage]);

  const fetchMobiles = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.mobiles.getAll({ 
        page: currentPage, 
        limit: 10,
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

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this mobile?')) {
      try {
        await adminAPI.mobiles.delete(id);
        fetchMobiles();
      } catch (error) {
        alert('Failed to delete mobile');
      }
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchMobiles();
  };

  if (loading) {
    return <div className="loading-container">Loading mobiles...</div>;
  }

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Manage Mobiles</h1>
        <Link to="/admin/mobiles/new" className="btn-primary">
          Add New Mobile
        </Link>
      </div>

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

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Brand</th>
              <th>Model</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mobiles.map(mobile => (
              <tr key={mobile._id}>
                <td>{mobile.brand}</td>
                <td>{mobile.model}</td>
                <td>₹{mobile.price}</td>
                <td>{mobile.stock}</td>
                <td>
                  <span className={`status-badge ${mobile.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                    {mobile.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="action-buttons">
                  <Link 
                    to={`/admin/mobiles/edit/${mobile._id}`}
                    className="btn-edit"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(mobile._id)}
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <Pagination 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default AdminMobiles;
