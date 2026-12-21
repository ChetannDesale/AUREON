
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            AUREON<span>.</span>
          </Link>
          <p>
            Discover quality products and enjoy
            a seamless shopping experience.
          </p>
        </div>

        <div className="footer-links-section">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/profile">My Account</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>

        <div className="footer-links-section">
          <h4>Information</h4>
          <Link to="/about">About Us</Link>
          <Link to="/return">Return Policy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          Â© {new Date().getFullYear()} AUREON.
          All rights reserved.
        </p>
        <span>Designed with care.</span>
      </div>
    </footer>
  );
};

export default Footer;
