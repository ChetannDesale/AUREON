
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import '../styles/admin.css';

const AdminProducts = () => {
  const { user } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await fetch('/api/products');
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Unable to fetch products.');
      }

      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      console.error('Product fetching error:', err);
      setError(err.message || 'Something went wrong while loading products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product? This action cannot be undone.'
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to delete product.');
      }

      setProducts((currentProducts) =>
        currentProducts.filter((product) => product._id !== id)
      );
    } catch (err) {
      console.error('Product deletion error:', err);
      alert(err.message || 'Unable to delete product.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="admin-dashboard admin-products-page">

      <div className="admin-products-header">
        <div>
          <span className="admin-eyebrow">SHOP MANAGEMENT</span>
          <h2>Manage Products</h2>
          <p>View, update and manage your store inventory.</p>
        </div>

        <Link to="/admin/add-product" className="admin-add-product-btn">
          <span>＋</span> Add Product
        </Link>
      </div>

      <div className="admin-products-summary">
        <div>
          <span className="admin-summary-label">Total Products</span>
          <strong>{loading ? '...' : products.length}</strong>
        </div>
        <span className="admin-summary-icon">🛍️</span>
      </div>

      <div className="admin-products-table-container">

        <div className="admin-table-heading">
          <div>
            <h3>Product Inventory</h3>
            <p>All products currently listed in your store.</p>
          </div>
        </div>

        {loading ? (
          <div className="admin-products-message">
            Loading products...
          </div>
        ) : error ? (
          <div className="admin-products-message admin-products-error">
            {error}
            <button onClick={fetchProducts}>Try Again</button>
          </div>
        ) : products.length === 0 ? (
          <div className="admin-products-message">
            <span>📦</span>
            <h3>No Products Found</h3>
            <p>Start by adding your first product to the store.</p>
            <Link to="/admin/add-product" className="admin-add-product-btn">
              ＋ Add Product
            </Link>
          </div>
        ) : (
          <div className="admin-table-scroll">
            <table className="admin-products-table">
              <thead>
                <tr>
                  <th>PRODUCT ID</th>
                  <th>PRODUCT NAME</th>
                  <th>PRICE</th>
                  <th>CATEGORY</th>
                  <th>STOCK</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td className="admin-product-id">
                      {product._id.substring(0, 8)}...
                    </td>

                    <td className="admin-product-name">
                      {product.name}
                    </td>

                    <td className="admin-product-price">
                      ₹{Number(product.price || 0).toFixed(2)}
                    </td>

                    <td>
                      <span className="admin-category-badge">
                        {product.category}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`admin-stock-badge ${Number(product.stock) > 0
                            ? 'in-stock'
                            : 'out-of-stock'
                          }`}
                      >
                        {Number(product.stock) > 0
                          ? `${product.stock} Available`
                          : 'Out of Stock'}
                      </span>
                    </td>

                    <td>
                      <div className="admin-product-actions">
                        <Link
                          to={`/admin/edit-product/${product._id}`}
                          className="admin-edit-btn"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="admin-delete-btn"
                          disabled={deletingId === product._id}
                        >
                          {deletingId === product._id
                            ? 'Deleting...'
                            : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
