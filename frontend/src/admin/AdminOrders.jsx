
import React, { useEffect, useState, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../styles/admin.css';

const AdminOrders = () => {
  const { user } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = useCallback(async () => {
    if (!user?.token) return;

    try {
      setLoading(true);
      setError('');

      const res = await fetch('/api/orders', {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Unable to fetch orders.');
      }

      setOrders(Array.isArray(data) ? data : data.orders || []);
    } catch (err) {
      console.error('Order fetching error:', err);
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, [user?.token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);

      const res = await fetch(`/api/orders/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Unable to update order status.');
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === id ? { ...order, status } : order
        )
      );
    } catch (err) {
      console.error('Order update error:', err);
      alert(err.message || 'Failed to update order.');
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Delivered':
        return 'delivered';
      case 'Shipped':
        return 'shipped';
      default:
        return 'pending';
    }
  };

  return (
    <div className="admin-dashboard admin-orders-page">

      <div className="admin-orders-header">
        <div>
          <span className="admin-eyebrow">SHOP MANAGEMENT</span>
          <h2>Manage Orders</h2>
          <p>Monitor customer orders and update delivery status.</p>
        </div>
      </div>

      <div className="admin-orders-summary">
        <div className="admin-order-stat">
          <span>Total Orders</span>
          <strong>{loading ? '...' : orders.length}</strong>
        </div>

        <div className="admin-order-stat">
          <span>Pending</span>
          <strong>
            {loading ? '...' : orders.filter(o => o.status === 'Pending').length}
          </strong>
        </div>

        <div className="admin-order-stat">
          <span>Shipped</span>
          <strong>
            {loading ? '...' : orders.filter(o => o.status === 'Shipped').length}
          </strong>
        </div>

        <div className="admin-order-stat">
          <span>Delivered</span>
          <strong>
            {loading ? '...' : orders.filter(o => o.status === 'Delivered').length}
          </strong>
        </div>
      </div>

      <div className="admin-orders-table-container">

        <div className="admin-table-heading">
          <div>
            <h3>Order Management</h3>
            <p>Review orders and manage their current status.</p>
          </div>
        </div>

        {loading ? (
          <div className="admin-products-message">
            Loading orders...
          </div>
        ) : error ? (
          <div className="admin-products-message admin-products-error">
            {error}
            <button onClick={fetchOrders}>Try Again</button>
          </div>
        ) : orders.length === 0 ? (
          <div className="admin-products-message">
            <span>📦</span>
            <h3>No Orders Yet</h3>
            <p>Customer orders will appear here.</p>
          </div>
        ) : (
          <div className="admin-table-scroll">
            <table className="admin-orders-table">
              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>CUSTOMER</th>
                  <th>TOTAL AMOUNT</th>
                  <th>ORDER DATE</th>
                  <th>STATUS</th>
                  <th>UPDATE STATUS</th>
                </tr>
              </thead>

              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td className="admin-order-id">
                      #{order._id.substring(0, 8)}
                    </td>

                    <td className="admin-customer-name">
                      {order.userId?.name || 'Deleted User'}
                    </td>

                    <td className="admin-order-total">
                      ₹{Number(order.totalAmount || 0).toFixed(2)}
                    </td>

                    <td>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </td>

                    <td>
                      <span className={`admin-order-status ${getStatusClass(order.status)}`}>
                        {order.status || 'Pending'}
                      </span>
                    </td>

                    <td>
                      <select
                        className="admin-status-select"
                        value={order.status || 'Pending'}
                        disabled={updatingId === order._id}
                        onChange={(e) => updateStatus(order._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>

                      {updatingId === order._id && (
                        <span className="admin-updating-text">
                          Updating...
                        </span>
                      )}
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

export default AdminOrders;
