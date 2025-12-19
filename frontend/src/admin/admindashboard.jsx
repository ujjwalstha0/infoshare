import React from 'react';

export default function AdminDashboard() {
  return (
    <div>
      <div className="admin-header">
        <h2 className="admin-title">Dashboard Overview</h2>
        <button className="edit-btn" style={{padding: '10px 20px'}}>Download Report</button>
      </div>

      <div className="admin-grid">
        <div className="stat-card">
          <div className="stat-number">12,450</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">85</div>
          <div className="stat-label">Blog Posts</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">342</div>
          <div className="stat-label">Daily AI Queries</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">12</div>
          <div className="stat-label">Pending Inquiries</div>
        </div>
      </div>

      <h3 style={{margin: '30px 0 20px'}}>Recent Activity</h3>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ram Sharma</td>
              <td>Asked about "Insurance Policy"</td>
              <td>2 mins ago</td>
              <td style={{color: '#34d399'}}>Completed</td>
            </tr>
            <tr>
              <td>Sita P.</td>
              <td>Submitted Contact Form</td>
              <td>15 mins ago</td>
              <td style={{color: '#fbbf24'}}>Pending</td>
            </tr>
            <tr>
              <td>Hari K.</td>
              <td>New Registration</td>
              <td>1 hour ago</td>
              <td style={{color: '#34d399'}}>Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
