import React, { useState } from "react"

export function Team() {
  const [expandedId, setExpandedId] = useState(null)
  const [activeTab, setActiveTab] = useState({})

  const team = [
    {
      id: 1,
      name: "Ujjwal Shrestha",
      role: "CEO & Lead Developer",
      bio: "Full-stack developer passionate about healthcare innovation and AI. Leading the charge in modernizing Nepal's digital infrastructure with cutting-edge solutions.",
      shortBio: "Building the bridge between tech and healthcare.",
      focus: "Frontend Architecture & AI Integration",
      skills: ["React", "Node.js", "AI/ML", "Three.js", "Python"],
      experience: "3+ years",
      email: "ujjwalwebhost@gmail.com",
      photo: "ujjwal1.jpg",
      color: "teal",
      social: {
        linkedin: "https://linkedin.com/in/ujjwal",
        twitter: "https://twitter.com/UjjwalStha_0",
        instagram: "https://www.instagram.com/us_in_np/?__pwa=1"
      },
      achievements: [
        { title: "10+ Projects", icon: "📱" },
        { title: "500+ Users", icon: "👥" },
        { title: "Tech Lead", icon: "⚛️" }
      ],
      stats: [
        { label: "Projects", value: "10+" },
        { label: "Users", value: "500+" },
        { label: "Exp", value: "3y" }
      ]
    },
    {
      id: 2,
      name: "Sudarshan Bhatarai",
      role: "CEO & Backend Developer",
      bio: "Backend specialist building robust and scalable systems. Expert in optimizing database queries and ensuring 99.9% uptime for critical applications.",
      shortBio: "Crafting powerful APIs and databases.",
      focus: "API Development & Database Optimization",
      skills: ["FastAPI", "Python", "PostgreSQL", "Docker", "AWS"],
      experience: "2+ years",
      email: "sudarshan@infoshare.com",
      photo: "sudarshan.jpg",
      color: "blue",
      social: {
        linkedin: "https://www.linkedin.com/in/sudarshanbhattarai/",
        twitter: "https://x.com/Sudarshan554",
        instagram: "https://www.instagram.com/sudarshan__bhattarai/"
      },
      achievements: [
        { title: "API Expert", icon: "🔌" },
        { title: "DB Wizard", icon: "🗄️" },
        { title: "Scale Hero", icon: "⚡" }
      ],
      stats: [
        { label: "APIs", value: "20+" },
        { label: "Optimized", value: "15+" },
        { label: "Exp", value: "2y" }
      ]
    },
    {
      id: 3,
      name: "Sudeep Joshi",
      role: "CEO & Full Stack Developer",
      bio: "Creating seamless user experiences with modern technology. Blending aesthetics with functionality to create pixel-perfect interfaces that users love.",
      shortBio: "UI/UX designer and deployment expert.",
      focus: "UI/UX Design & Cloud Deployment",
      skills: ["React", "Figma", "DevOps", "AWS", "CI/CD"],
      experience: "2+ years",
      email: "sudeep@infoshare.com",
      photo: "sudeep.jpg",
      color: "purple",
      social: {
        linkedin: "https://linkedin.com/in/sudeep",
        twitter: "https://x.com/pheon_x53142",
        instagram: "https://www.instagram.com/sudeepjoci/"
      },
      achievements: [
        { title: "UI Master", icon: "🎨" },
        { title: "Cloud Ninja", icon: "☁️" },
        { title: "UX Pro", icon: "🚀" }
      ],
      stats: [
        { label: "Designs", value: "25+" },
        { label: "Deploys", value: "30+" },
        { label: "Exp", value: "2y" }
      ]
    }
  ]

  const handleCardClick = (id) => {
    if (expandedId !== id) {
      setExpandedId(id)
    }
  }

  const handleClose = (e) => {
    e.stopPropagation()
    setExpandedId(null)
  }

  return (
    <section className="team-section">
      <div className="team-background">
        <div className="floating-blob blob-1"></div>
        <div className="floating-blob blob-2"></div>
        <div className="floating-blob blob-3"></div>
      </div>

      <div className="section-header">
        <div className="section-label">🚀 Dream Team</div>
        <h2>Meet the <span className="gradient-text">Innovators</span></h2>
        <p className="section-subtitle">
          Passionate engineers building the future of healthcare technology in Nepal.
        </p>
      </div>

      <div className="team-container">
        {team.map((member) => {
          const isExpanded = expandedId === member.id;
          
          return (
            <div 
              key={member.id} 
              className={`team-member-wrapper ${isExpanded ? 'expanded' : ''} ${expandedId && !isExpanded ? 'dimmed' : ''}`}
            >
              <div 
                className={`team-card color-${member.color} ${isExpanded ? 'active-card' : ''}`}
                onClick={() => handleCardClick(member.id)}
              >
                
                {/* --- CLOSE BUTTON --- */}
                {isExpanded && (
                  <button className="close-btn-floating" onClick={handleClose}>✕</button>
                )}

                {/* --- COLLAPSED VIEW (Circular Image + Name) --- */}
                {!isExpanded && (
                  <div className="collapsed-view-content">
                    <div className="circle-image-wrapper">
                      <img src={member.photo} alt={member.name} className="circle-image" />
                    </div>
                    <div className="collapsed-text">
                      <h3 className="member-name">{member.name}</h3>
                      <span className="member-role">{member.role}</span>
                      <span className="tap-hint-text">Tap to View Details</span>
                    </div>
                  </div>
                )}

                {/* --- EXPANDED VIEW DETAILS (Standard Layout) --- */}
                {isExpanded && (
                  <>
                    <div className="card-image expanded-image">
                      <img src={member.photo} alt={member.name} className="member-image" />
                    </div>

                    <div className="card-content expanded-content">
                      <div className="header-group">
                        <h3 className="member-name large">{member.name}</h3>
                        <span className="member-role large">{member.role}</span>
                      </div>

                      <div className="expanded-content-area slide-up">
                        {/* Navigation Tabs */}
                        <div className="expanded-tabs">
                          {['about', 'skills', 'achievements'].map((tab) => (
                            <button 
                              key={tab}
                              className={`tab-btn ${(activeTab[member.id] || 'about') === tab ? 'active' : ''}`}
                              onClick={(e) => { e.stopPropagation(); setActiveTab({...activeTab, [member.id]: tab}); }}
                            >
                              {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                          ))}
                        </div>

                        {/* Tab Content */}
                        <div className="tab-body">
                          {(activeTab[member.id] || 'about') === 'about' && (
                            <div className="tab-pane fade-in">
                              <p className="full-bio">{member.bio}</p>
                              <div className="expanded-stats-row">
                                {member.stats.map((stat, idx) => (
                                  <div key={idx} className="expanded-stat-item">
                                    <strong>{stat.value}</strong>
                                    <span>{stat.label}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="info-grid">
                                <div className="info-item">
                                  <label>Focus Area</label>
                                  <span>{member.focus}</span>
                                </div>
                                <div className="info-item">
                                  <label>Experience</label>
                                  <span>{member.experience}</span>
                                </div>
                                <div className="info-item">
                                  <label>Email</label>
                                  <span>{member.email}</span>
                                </div>
                              </div>
                              <div className="social-row">
                                <a href={member.social.linkedin} target="_blank" rel="noreferrer" className="social-pill">LinkedIn</a>
                                <a href={member.social.twitter} target="_blank" rel="noreferrer" className="social-pill">Twitter</a>
                                <a href={member.social.instagram} target="_blank" rel="noreferrer" className="social-pill">Instagram</a>
                              </div>
                            </div>
                          )}

                          {(activeTab[member.id] || 'about') === 'skills' && (
                            <div className="tab-pane fade-in">
                              <h4 className="tab-title">Technical Expertise</h4>
                              <div className="skills-cloud">
                                {member.skills.map((skill, idx) => (
                                  <span key={idx} className="skill-chip">{skill}</span>
                                ))}
                              </div>
                            </div>
                          )}

                          {(activeTab[member.id] || 'about') === 'achievements' && (
                            <div className="tab-pane fade-in">
                              <h4 className="tab-title">Key Milestones</h4>
                              <div className="achievements-grid">
                                {member.achievements.map((item, idx) => (
                                  <div key={idx} className="achievement-box">
                                    <span className="ach-icon">{item.icon}</span>
                                    <span className="ach-text">{item.title}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  )
}
