
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/admin.css';

const AddProduct = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: ''
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];

    if (selectedImage) {
      if (!selectedImage.type.startsWith('image/')) {
        setError('Please select a valid image file.');
        setImage(null);
        e.target.value = '';
        return;
      }

      setError('');
      setImage(selectedImage);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!image) {
      setError('Please select a product image.');
      return;
    }

    if (Number(formData.price) <= 0) {
      setError('Price must be greater than zero.');
      return;
    }

    if (Number(formData.stock) < 0) {
      setError('Stock cannot be negative.');
      return;
    }

    setLoading(true);

    const data = new FormData();
    data.append('name', formData.name.trim());
    data.append('description', formData.description.trim());
    data.append('price', formData.price);
    data.append('category', formData.category.trim());
    data.append('stock', formData.stock);
    data.append('image', image);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${user.token}`
        },
        body: data
      });

      const responseData = await res.json();

      if (!res.ok) {
        throw new Error(responseData.message || 'Error creating product.');
      }

      alert('Product created successfully!');
      navigate('/shop');
    } catch (err) {
      setError(err.message || 'Something went wrong while creating the product.');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="admin-add-product-page">
      <div className="admin-add-product-header">
        <span className="admin-eyebrow">PRODUCT MANAGEMENT</span>
        <h1 className="admin-heading">Add New Product</h1>
        <p>Create a new product and make it available in your AUREON store.</p>
      </div>

      <div className="admin-add-product-card">
        <div className="admin-add-product-card-heading">
          <h3>Product Information</h3>
          <span>All fields are required</span>
        </div>

        <form onSubmit={handleSubmit} className="admin-add-product-form">
          <div className="admin-form-group">
            <label htmlFor="product-name">Product Name</label>
            <input
              id="product-name"
              type="text"
              name="name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={handleChange}
              required
              maxLength="120"
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="product-description">Description</label>
            <textarea
              id="product-description"
              name="description"
              placeholder="Describe your product..."
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div className="admin-form-row">
            <div className="admin-form-group">
              <label htmlFor="product-price">Price (₹)</label>
              <input
                id="product-price"
                type="number"
                name="price"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="product-stock">Stock Quantity</label>
              <input
                id="product-stock"
                type="number"
                name="stock"
                placeholder="Enter quantity"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                step="1"
                required
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label htmlFor="product-category">Category</label>
            <input
              id="product-category"
              type="text"
              name="category"
              placeholder="e.g. Electronics, Clothing, Furniture"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-image-upload">
            <label htmlFor="product-image">Product Image</label>
            <p>Choose an image to upload to Cloudinary.</p>

            <input
              id="product-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />

            {image && (
              <div className="admin-selected-image">
                <span>Selected image</span>
                <strong>{image.name}</strong>
              </div>
            )}
          </div>

          {error && (
            <div className="admin-form-error">
              {error}
            </div>
          )}

          <div className="admin-add-product-actions">
            <button
              type="button"
              className="admin-cancel-product-btn"
              onClick={() => navigate('/admin/products')}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-publish-product-btn"
              disabled={loading}
            >
              {loading ? 'Uploading & Creating...' : 'Publish Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
