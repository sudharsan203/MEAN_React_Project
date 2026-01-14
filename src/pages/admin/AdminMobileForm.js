import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import './Admin.css';

const AdminMobileForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    price: '',
    stock: '',
    description: '',
      imageUrl: "",
    specifications: {
      ram: '',
      storage: '',
      camera: '',
      battery: '',
      processor: '',
      display: '',
    },
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      fetchMobile();
    }
  }, [id]);

  const fetchMobile = async () => {
    try {
      const response = await adminAPI.mobiles.getById(id);
      const mobile = response.data.data;
      setFormData({
        brand: mobile.brand || '',
        model: mobile.model || '',
        price: mobile.price || '',
        stock: mobile.stock || '',
        description: mobile.description || '',
        specifications: mobile.specifications || {
          ram: '',
          storage: '',
          camera: '',
          battery: '',
          processor: '',
        },
      });
    } catch (err) {
      setError('Failed to load mobile data');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('spec_')) {
      const specName = name.replace('spec_', '');
      setFormData({
        ...formData,
        specifications: {
          ...formData.specifications,
          [specName]: value,
        },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await adminAPI.mobiles.update(id, formData);
      } else {
        await adminAPI.mobiles.create(formData);
      }
      navigate('/admin/mobiles');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save mobile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>{isEdit ? 'Edit Mobile' : 'Add New Mobile'}</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label htmlFor="brand">Brand *</label>
          <input
            type="text"
            id="brand"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="model">Model *</label>
          <input
            type="text"
            id="model"
            name="model"
            value={formData.model}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <h3>Specifications</h3>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="spec_ram">RAM</label>
            <input
              type="text"
              id="spec_ram"
              name="spec_ram"
              value={formData.specifications.ram}
              onChange={handleChange}
              placeholder="e.g., 8GB"
            />
          </div>

          <div className="form-group">
            <label htmlFor="spec_storage">Storage</label>
            <input
              type="text"
              id="spec_storage"
              name="spec_storage"
              value={formData.specifications.storage}
              onChange={handleChange}
              placeholder="e.g., 128GB"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="spec_camera">Camera</label>
            <input
              type="text"
              id="spec_camera"
              name="spec_camera"
              value={formData.specifications.camera}
              onChange={handleChange}
              placeholder="e.g., 48MP"
            />
          </div>

          <div className="form-group">
            <label htmlFor="spec_battery">Battery</label>
            <input
              type="text"
              id="spec_battery"
              name="spec_battery"
              value={formData.specifications.battery}
              onChange={handleChange}
              placeholder="e.g., 5000mAh"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="spec_processor">Processor</label>
          <input
            type="text"
            id="spec_processor"
            name="spec_processor"
            value={formData.specifications.processor}
            onChange={handleChange}
            placeholder="e.g., Snapdragon 888"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isEdit ? 'Update Mobile' : 'Add Mobile'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/admin/mobiles')}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminMobileForm;
