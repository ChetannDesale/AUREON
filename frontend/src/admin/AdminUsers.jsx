
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../styles/admin.css';

const AdminUsers = () => {
  const { user } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      if (!user?.token) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');

        const res = await fetch('/api/auth/users', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Unable to fetch users.');
        }

        setUsers(Array.isArray(data) ? data : data.users || []);
      } catch (err) {
        setError(err.message || 'Something went wrong while loading users.');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [user?.token]);

  const adminCount = users.filter((u) => u.role === 'admin').length;
  const customerCount = users.length - adminCount;

  return (
    <div className="admin-users-page">
      <div className="admin-users-header">
        <div>
          <span className="admin-eyebrow">USER MANAGEMENT</span>
          <h1 className="admin-heading">User Directory</h1>
          <p className="admin-users-subtitle">
            View and monitor all registered AUREON users.
          </p>
        </div>

        <div className="admin-users-total">
          <span>Total Registered</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      <div className="admin-users-summary">
        <div className="admin-user-stat">
          <span className="admin-user-stat-label">Total Users</span>
          <strong>{users.length}</strong>
          <small>Registered accounts</small>
        </div>

        <div className="admin-user-stat">
          <span className="admin-user-stat-label">Administrators</span>
          <strong>{adminCount}</strong>
          <small>Admin accounts</small>
        </div>

        <div className="admin-user-stat">
          <span className="admin-user-stat-label">Customers</span>
          <strong>{customerCount}</strong>
          <small>Regular user accounts</small>
        </div>
      </div>

      <div className="admin-users-table-container">
        <div className="admin-users-table-heading">
          <div>
            <h3>All Users</h3>
            <p>Account information and registration details</p>
          </div>
          <span className="admin-users-count">
            {users.length} {users.length === 1 ? 'Account' : 'Accounts'}
          </span>
        </div>

        {loading ? (
          <div className="admin-users-message">
            <div className="admin-users-loader"></div>
            <p>Loading user information...</p>
          </div>
        ) : error ? (
          <div className="admin-users-message admin-users-error">
            <h3>Unable to load users</h3>
            <p>{error}</p>
          </div>
        ) : users.length === 0 ? (
          <div className="admin-users-message">
            <h3>No users found</h3>
            <p>Registered accounts will appear here.</p>
          </div>
        ) : (
          <div className="admin-users-table-scroll">
            <table className="admin-users-table">
              <thead>
                <tr>
                  <th>USER ID</th>
                  <th>NAME</th>
                  <th>EMAIL ADDRESS</th>
                  <th>ROLE</th>
                  <th>JOINED DATE</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="admin-user-id">
                      {u._id ? `${u._id.substring(0, 8)}...` : 'N/A'}
                    </td>

                    <td className="admin-user-name">
                      {u.name || 'Unknown'}
                    </td>

                    <td className="admin-user-email">
                      {u.email || 'N/A'}
                    </td>

                    <td>
                      <span
                        className={`admin-user-role ${u.role === 'admin'
                            ? 'admin-user-role-admin'
                            : 'admin-user-role-customer'
                          }`}
                      >
                        {u.role || 'user'}
                      </span>
                    </td>

                    <td className="admin-user-date">
                      {u.createdAt
                        ? new Date(u.createdAt).toLocaleDateString()
                        : 'N/A'}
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

export default AdminUsers;
