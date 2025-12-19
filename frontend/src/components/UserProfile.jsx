import React, { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"

export function UserProfile({ setCurrentSection }) {
  const { user, isLoggedIn } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // ✅ INTELLIGENT NAME LOGIC
  const getDisplayName = () => {
    if (user.name) return user.name;
    if (user.given_name && user.family_name) return `${user.given_name} ${user.family_name}`;
    if (user.email) return user.email.split('@')[0]; // Fallback to email username
    return "User";
  }

  // ✅ INTELLIGENT PROVIDER LOGIC
  const getProvider = () => {
    if (user.provider) return user.provider;
    if (user.sub && user.sub.length > 20) return "Google"; // Google IDs are long
    return "Email";
  }

  const getImageUrl = (picture) => {
    if (!picture) return null;
    if (picture.startsWith('http')) return picture;
    return `http://localhost:8000${picture}`;
  }

  if (!isLoggedIn || !user) {
    return <div className="profile-loading"><div className="loader"></div></div>
  }

  const displayName = getDisplayName();
  const provider = getProvider();
  const memberSince = user.created_at 
    ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : "December 2025";

  return (
    <div className={`user-profile-wrapper ${mounted ? 'visible' : ''}`}>
      
      {/* 3D BACKGROUND */}
      <div className="mesh-gradient-bg"></div>

      <div className="profile-container">
        
        {/* HEADER */}
        <div className="profile-header-premium">
          <div className="header-glass-card slide-up-1">
            <span className="premium-badge">✨ PRO MEMBER</span>
            <h1>Hello, {displayName.split(' ')[0]}</h1>
            <p>Welcome to your personal dashboard</p>
          </div>
        </div>

        {/* TABS */}
        <div className="profile-tabs-floating slide-up-2">
          {['Overview', 'Activity', 'Settings'].map(tab => (
            <button 
              key={tab}
              className={`floating-tab ${activeTab === tab.toLowerCase() ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.toLowerCase())}
            >
              {tab}
              {activeTab === tab.toLowerCase() && <span className="glow-dot"></span>}
            </button>
          ))}
        </div>

        <div className="profile-grid">
          
          {/* LEFT COLUMN - ID CARD */}
          <div className="profile-left-col">
            <div className="profile-card id-card slide-up-3">
              <div className="card-shine"></div>
              
              <div className="avatar-super-wrapper">
                <div className="avatar-ring-animated"></div>
                {user.picture ? (
                  <img src={getImageUrl(user.picture)} alt="Profile" className="avatar-img" />
                ) : (
                  <div className="avatar-placeholder">{displayName.charAt(0).toUpperCase()}</div>
                )}
                <div className="status-indicator online"></div>
              </div>
              
              <h2 className="id-name">{displayName}</h2>
              <p className="id-email">{user.email}</p>
              
              <div className="id-tags">
                <span className={`tag ${provider.toLowerCase()}`}>{provider}</span>
                <span className="tag location">🇳🇵 Nepal</span>
              </div>

              <div className="stats-matrix">
                <div className="matrix-item">
                  <span className="matrix-val">25</span>
                  <span className="matrix-lbl">Queries</span>
                </div>
                <div className="matrix-line"></div>
                <div className="matrix-item">
                  <span className="matrix-val">4.9</span>
                  <span className="matrix-lbl">Rating</span>
                </div>
              </div>
            </div>

            {/* COMPLETENESS */}
            <div className="profile-card progress-card slide-up-4">
              <div className="progress-header">
                <span>Profile Health</span>
                <span className="percent">95%</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar-glow" style={{width: mounted ? '95%' : '0%'}}></div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - DETAILS */}
          <div className="profile-right-col">
            
            {/* DETAILS GRID */}
            <div className="profile-card details-card slide-up-5">
              <div className="details-header">
                <h3>Account Overview</h3>
                <button className="edit-btn-glass" onClick={() => setCurrentSection('edit-profile')}>
                  Edit Details
                </button>
              </div>

              <div className="details-grid">
                <div className="detail-box">
                  <span className="detail-label">Full Name</span>
                  <p className="detail-value">{displayName}</p>
                </div>
                <div className="detail-box">
                  <span className="detail-label">Email</span>
                  <p className="detail-value">{user.email}</p>
                </div>
                <div className="detail-box">
                  <span className="detail-label">Provider</span>
                  <p className="detail-value" style={{textTransform:'capitalize'}}>{provider}</p>
                </div>
                <div className="detail-box">
                  <span className="detail-label">Joined</span>
                  <p className="detail-value">{memberSince}</p>
                </div>
                <div className="detail-box full">
                  <span className="detail-label">Bio</span>
                  <p className="detail-value bio">
                    {user.bio || "Crafting the future of healthcare technology. No bio added yet."}
                  </p>
                </div>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="profile-card actions-card slide-up-6">
              <h3>Quick Access</h3>
              <div className="action-buttons-row">
                <button 
                  className="action-btn-premium primary" 
                  onClick={() => setCurrentSection('edit-profile')}
                >
                  <div className="btn-icon">✏️</div>
                  <div className="btn-text">
                    <strong>Update Profile</strong>
                    <span>Change your personal info</span>
                  </div>
                  <div className="btn-arrow">→</div>
                </button>

                <button 
                  className="action-btn-premium secondary" 
                  onClick={() => setCurrentSection('chat')}
                >
                  <div className="btn-icon">💬</div>
                  <div className="btn-text">
                    <strong>Launch Assistant</strong>
                    <span>Start a new AI chat session</span>
                  </div>
                  <div className="btn-arrow">→</div>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
