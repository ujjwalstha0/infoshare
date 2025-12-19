import React, { useState } from 'react';

export default function ManageBlogs() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "How RAG Works", category: "Tech", date: "Dec 10" },
    { id: 2, title: "Healthcare AI", category: "Health", date: "Dec 08" },
  ]);

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this blog?")) {
      setBlogs(blogs.filter(b => b.id !== id));
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h2 className="admin-title">Manage Blogs</h2>
        <button className="action-btn edit-btn" style={{padding: '10px 20px', background: '#14b8a6'}}>
          + Add New Blog
        </button>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map(blog => (
              <tr key={blog.id}>
                <td>#{blog.id}</td>
                <td style={{fontWeight: '600'}}>{blog.title}</td>
                <td><span style={{background: '#334155', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem'}}>{blog.category}</span></td>
                <td>{blog.date}</td>
                <td>
                  <button className="action-btn edit-btn">Edit</button>
                  <button className="action-btn delete-btn" onClick={() => handleDelete(blog.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
