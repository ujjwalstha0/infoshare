import React, { useState } from 'react';
import './admin.css';
import AdminDashboard from './admindashboard';
import ManageBlogs from './manageblogs';
import ManageUsers from './manageusers';

export default function AdminLayout({ setCurrentSection }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          ⚡ InfoShare Admin
        </div>
        <nav className="admin-nav">
          <button 
            className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'blogs' ? 'active' : ''}`}
            onClick={() => setActiveTab('blogs')}
          >
            📝 Manage Blogs
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Manage Users
          </button>
          <button 
            className="admin-nav-item"
            style={{marginTop: 'auto', color: '#f87171'}}
            onClick={() => setCurrentSection('home')}
          >
            🚪 Logout / Exit
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="admin-content">
        {activeTab === 'dashboard' && <AdminDashboard />}
        {activeTab === 'blogs' && <ManageBlogs />}
        {activeTab === 'users' && <ManageUsers />}
      </main>
    </div>
  );
}
