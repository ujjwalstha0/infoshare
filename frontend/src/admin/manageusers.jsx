import React, { useState } from 'react';

export default function ManageUsers() {
  const [users, setUsers] = useState([
    { id: 101, name: "Ram Sharma", email: "ram@example.com", role: "User", status: "Active" },
    { id: 102, name: "Sita P.", email: "sita@example.com", role: "User", status: "Active" },
    { id: 103, name: "Hari K.", email: "hari@admin.com", role: "Admin", status: "Active" },
  ]);

  return (
    <div>
      <div className="admin-header">
        <h2 className="admin-title">Manage Users</h2>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>#{user.id}</td>
                <td style={{fontWeight: '600'}}>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span style={{
                    background: user.role === 'Admin' ? 'rgba(20, 184, 166, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                    color: user.role === 'Admin' ? '#14b8a6' : '#60a5fa',
                    padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem'
                  }}>
                    {user.role}
                  </span>
                </td>
                <td><span style={{color: '#34d399'}}>● {user.status}</span></td>
                <td>
                  <button className="action-btn edit-btn">Edit</button>
                  <button className="action-btn delete-btn">Block</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
