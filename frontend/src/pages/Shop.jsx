
import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);

  const [pages, setPages] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          keyword: search,
          category,
          minPrice,
          maxPrice,
          sort,
          page: page.toString(),
          limit: '8'
        });

        const res = await fetch(`/api/products?${params}`);

        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await res.json();

        setProducts(data.products);
        setPages(data.pages);
        setTotal(data.total);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category, minPrice, maxPrice, sort, page]);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="shop-container">
      <h2>All Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => handleFilterChange(setSearch, e.target.value)}
        className="search-bar"
      />

      <div className="shop-filters">

        <select
          value={category}
          onChange={(e) => handleFilterChange(setCategory, e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Accessories">Accessories</option>
          <option value="Home">Home</option>
        </select>

        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          min="0"
          onChange={(e) => handleFilterChange(setMinPrice, e.target.value)}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          min="0"
          onChange={(e) => handleFilterChange(setMaxPrice, e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => handleFilterChange(setSort, e.target.value)}
        >
          <option value="">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>

      </div>

      <p>{total} products found</p>

      {loading ? (
        <div>Loading...</div>
      ) : products.length === 0 ? (
        <div>No products found.</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {!loading && pages > 1 && (
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>

          <span>Page {page} of {pages}</span>

          <button
            disabled={page === pages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;
