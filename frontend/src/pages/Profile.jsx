
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/profile.css';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchMyOrders = async () => {
      try {
        const res = await fetch('/api/orders/myorders', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });

        const data = await res.json();

        if (res.ok) {
          setOrders(Array.isArray(data) ? data : []);
        } else {
          if (res.status === 401) {
            logout();
            navigate('/login');
          }

          setOrders([]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, [user, navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="profile-container">

      {/* Profile Header */}
      <section className="profile-header">

        <div className="profile-info">
          <span className="profile-label">MY ACCOUNT</span>

          <h2>My Profile</h2>

          <div className="profile-detail">
            <span>Name</span>
            <strong>{user.name}</strong>
          </div>

          <div className="profile-detail">
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>

          <div className="profile-detail">
            <span>Account Type</span>
            <span className="account-badge">
              {user.role.toUpperCase()}
            </span>
          </div>
        </div>

        <button onClick={handleLogout} className="profile-logout">
          Logout
        </button>

      </section>

      {/* Order History */}
      <section className="order-history">

        <div className="order-heading">
          <div>
            <span className="profile-label">YOUR PURCHASES</span>
            <h3>Order History</h3>
          </div>

          <span className="order-count">
            {orders.length} Orders
          </span>
        </div>

        {loading ? (
          <div className="profile-message">
            Fetching your orders...
          </div>

        ) : orders.length === 0 ? (

          <div className="empty-orders">
            <div className="empty-order-icon">🛍️</div>
            <h4>No orders yet</h4>
            <p>
              You haven't placed any orders yet.
              Start exploring our collection!
            </p>

            <Link to="/shop" className="profile-shop-btn">
              Start Shopping →
            </Link>
          </div>

        ) : (

          <div className="orders-list">

            {orders.map(order => (
              <div className="order-card" key={order._id}>

                <div className="order-details">

                  <p>
                    <span>Order ID</span>
                    <strong>{order._id}</strong>
                  </p>

                  <p>
                    <span>Placed On</span>
                    <strong>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </strong>
                  </p>

                  <p>
                    <span>Total Amount</span>
                    <strong className="order-total">
                      ₹{Number(order.totalAmount).toFixed(2)}
                    </strong>
                  </p>

                </div>

                <div className="order-status-wrapper">
                  <span className={`order-status ${order.status === 'Delivered'
                      ? 'status-delivered'
                      : order.status === 'Shipped'
                        ? 'status-shipped'
                        : 'status-pending'
                    }`}>
                    {order.status}
                  </span>
                </div>

              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
};

export default Profile;
