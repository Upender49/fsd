import React, { useState } from 'react';

const AddProductForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    release_year: new Date().getFullYear(),
    price_usd: '',
    display_size_inches: '',
    storage_gb: '',
    ram_gb: '',
    os: '',
    battery_capacity_mah: '',
    is_5g_supported: true,
    color: '',
    camera_main: '',
    camera_ultrawide: '',
    camera_telephoto: '',
    camera_front: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const payload = {
      brand: formData.brand,
      model: formData.model,
      release_year: Number(formData.release_year),
      price_usd: Number(formData.price_usd),
      display_size_inches: Number(formData.display_size_inches),
      storage_gb: Number(formData.storage_gb),
      ram_gb: Number(formData.ram_gb),
      os: formData.os,
      battery_capacity_mah: Number(formData.battery_capacity_mah),
      is_5g_supported: formData.is_5g_supported,
      color: formData.color,
      camera: {
        main_mp: Number(formData.camera_main),
        ultrawide_mp: Number(formData.camera_ultrawide),
        telephoto_mp: Number(formData.camera_telephoto),
        front_mp: Number(formData.camera_front)
      }
    };

    onSubmit(payload);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>Add New Product</h2>
        <form onSubmit={handleSubmit}>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Brand</label>
              <input required type="text" name="brand" value={formData.brand} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Model</label>
              <input required type="text" name="model" value={formData.model} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Price (USD)</label>
              <input required type="number" step="0.01" name="price_usd" value={formData.price_usd} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Release Year</label>
              <input required type="number" name="release_year" value={formData.release_year} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>RAM (GB)</label>
              <input required type="number" name="ram_gb" value={formData.ram_gb} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Storage (GB)</label>
              <input required type="number" name="storage_gb" value={formData.storage_gb} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Display Size (Inches)</label>
              <input required type="number" step="0.01" name="display_size_inches" value={formData.display_size_inches} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Battery (mAh)</label>
              <input required type="number" name="battery_capacity_mah" value={formData.battery_capacity_mah} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Operating System</label>
              <input required type="text" name="os" value={formData.os} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Color</label>
              <input required type="text" name="color" value={formData.color} onChange={handleChange} />
            </div>
          </div>

          <h3>Camera Settings</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Main Camera</label>
              <input required type="number" name="camera_main" value={formData.camera_main} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Ultrawide Camera</label>
              <input required type="number" name="camera_ultrawide" value={formData.camera_ultrawide} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Telephoto Camera</label>
              <input required type="number" name="camera_telephoto" value={formData.camera_telephoto} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Front Camera</label>
              <input required type="number" name="camera_front" value={formData.camera_front} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="checkbox" id="is_5g" name="is_5g_supported" checked={formData.is_5g_supported} onChange={handleChange} style={{ width: 'auto' }} />
            <label htmlFor="is_5g" style={{ marginBottom: 0 }}>Supports 5G Network</label>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn btn-cancel">Cancel</button>
            <button type="submit" className="btn">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductForm;
