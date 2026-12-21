
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/admin.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await fetch('/api/analytics', {
          headers: { Authorization: `Bearer ${user.token}` }
        });

        const data = await res.json();

        if (res.ok) {
          setStats(data);
        } else {
          if (res.status === 401) {
            navigate('/login');
          }

          setStats({
            totalOrders: 0,
            totalProducts: 0,
            totalUsers: 0,
            totalRevenue: 0
          });
        }
      } catch (error) {
        console.error(error);
        setStats({
          totalOrders: 0,
          totalProducts: 0,
          totalUsers: 0,
          totalRevenue: 0
        });
      }
    };

    fetchStats();
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  const dashboardCards = [
    {
      title: 'Total Orders',
      value: stats?.totalOrders ?? 0,
      icon: '📦',
      description: 'Orders received'
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts ?? 0,
      icon: '🛍️',
      description: 'Products available'
    },
    {
      title: 'Total Users',
      value: stats?.totalUsers ?? 0,
      icon: '👥',
      description: 'Registered customers'
    },
    {
      title: 'Total Revenue',
      value: `₹${Number(stats?.totalRevenue ?? 0).toFixed(2)}`,
      icon: '💰',
      description: 'Total sales revenue'
    }
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-welcome">
        <div className="admin-heading">
          <img
            src="/AUREONLogo.png"
            alt="AUREON Logo"
            className="admin-logo"
          />
          <div>
            <span className="admin-eyebrow">AUREON MANAGEMENT</span>
            <h2>Admin Dashboard</h2>
          </div>
        </div>

        <p>
          Welcome back, <strong>{user.name}</strong>!
          Here's an overview of your store.
        </p>
      </div>

      <section className="admin-stats-section">
        <div className="admin-section-heading">
          <div>
            <span className="admin-eyebrow">STORE OVERVIEW</span>
            <h3>Performance Summary</h3>
          </div>
        </div>

        {stats ? (
          <div className="admin-stats-grid">
            {dashboardCards.map((card) => (
              <div className="admin-stat-card" key={card.title}>
                <div className="admin-stat-top">
                  <span className="admin-stat-icon">{card.icon}</span>
                  <span className="admin-stat-dot"></span>
                </div>

                <h4>{card.title}</h4>
                <div className="admin-stat-value">{card.value}</div>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="admin-loading">Loading store metrics...</div>
        )}
      </section>

      <section className="admin-controls">
        <div className="admin-section-heading">
          <div>
            <span className="admin-eyebrow">QUICK ACTIONS</span>
            <h3>Administrative Controls</h3>
          </div>
        </div>

        <div className="admin-actions-grid">
          <button
            className="admin-action-btn admin-action-primary"
            onClick={() => navigate('/admin/add-product')}
          >
            <span>＋</span>
            <div>
              <strong>Add Product</strong>
              <small>Add a new item to your store</small>
            </div>
          </button>

          <button
            className="admin-action-btn"
            onClick={() => navigate('/admin/products')}
          >
            <span>🛍️</span>
            <div>
              <strong>Manage Products</strong>
              <small>View and update products</small>
            </div>
          </button>

          <button
            className="admin-action-btn"
            onClick={() => navigate('/admin/orders')}
          >
            <span>🚚</span>
            <div>
              <strong>Manage Orders</strong>
              <small>Track customer orders</small>
            </div>
          </button>

          <button
            className="admin-action-btn"
            onClick={() => navigate('/admin/users')}
          >
            <span>👥</span>
            <div>
              <strong>Users Directory</strong>
              <small>View registered customers</small>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
