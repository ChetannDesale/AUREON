
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products?limit=4');

        if (!res.ok) {
          throw new Error('Failed to fetch featured products');
        }

        const data = await res.json();
        setProducts(data.products || []);

      } catch (error) {
        console.error(error);
        setError('Unable to load featured products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home-container">

      <div className="hero-banner">
        <h1>Welcome to AUREON</h1>
        <p>Discover the best products at unbeatable prices.</p>

        <Link to="/shop" className="btn">
          Explore Products
        </Link>
      </div>

      <h2>Featured Products</h2>

      {loading ? (
        <div>Loading products...</div>
      ) : error ? (
        <div>{error}</div>
      ) : products.length === 0 ? (
        <div>No featured products available.</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      <div className="view-all-container">
        <Link to="/shop" className="btn">
          View All Products
        </Link>
      </div>

    </div>
  );
};

export default Home;
