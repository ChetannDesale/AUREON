
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/admin.css';

const EditProduct = () => {
  const { id } = useParams();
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
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchProduct = async () => {
      try {
        setFetching(true);
        setError('');

        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Unable to fetch product details.');
        }

        setFormData({
          name: data.name || '',
          description: data.description || '',
          price: data.price ?? '',
          category: data.category || '',
          stock: data.stock ?? ''
        });
      } catch (err) {
        setError(err.message || 'Something went wrong while loading the product.');
      } finally {
        setFetching(false);
      }
    };

    fetchProduct();
  }, [id, user, navigate]);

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

    if (image) {
      data.append('image', image);
    }

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${user.token}`
        },
        body: data
      });

      const responseData = await res.json();

      if (!res.ok) {
        throw new Error(responseData.message || 'Error updating product.');
      }

      alert('Product updated successfully!');
      navigate('/admin/products');
    } catch (err) {
      setError(err.message || 'Something went wrong while updating the product.');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  if (fetching) {
    return (
      <div className="admin-users-message">
        <div className="admin-users-loader"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  return (
    <div className="admin-add-product-page">
      <div className="admin-add-product-header">
        <span className="admin-eyebrow">PRODUCT MANAGEMENT</span>
        <h1 className="admin-heading">Edit Product</h1>
        <p>Update product information and manage your store inventory.</p>
      </div>

      <div className="admin-add-product-card">
        <div className="admin-add-product-card-heading">
          <h3>Product Information</h3>
          <span>Update the required details</span>
        </div>

        <form onSubmit={handleSubmit} className="admin-add-product-form">
          <div className="admin-form-group">
            <label htmlFor="edit-product-name">Product Name</label>
            <input
              id="edit-product-name"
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
            <label htmlFor="edit-product-description">Description</label>
            <textarea
              id="edit-product-description"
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
              <label htmlFor="edit-product-price">Price (₹)</label>
              <input
                id="edit-product-price"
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
              <label htmlFor="edit-product-stock">Stock Quantity</label>
              <input
                id="edit-product-stock"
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
            <label htmlFor="edit-product-category">Category</label>
            <input
              id="edit-product-category"
              type="text"
              name="category"
              placeholder="e.g. Electronics, Clothing, Furniture"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-image-upload">
            <label htmlFor="edit-product-image">Replace Product Image</label>
            <p>Image replacement is optional. Leave empty to keep the current image.</p>

            <input
              id="edit-product-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            {image && (
              <div className="admin-selected-image">
                <span>New image selected</span>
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
              {loading ? 'Updating Product...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
