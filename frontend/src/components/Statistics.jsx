import React from "react"

export function Statistics() {
  const stats = [
    { number: "2.7K+", label: "Documents Indexed", icon: "📚" },
    { number: "421", label: "Hospitals", icon: "🏥" },
    { number: "1.2K+", label: "Medicines", icon: "💊" }, // Added Pill Icon
    { number: "99.9%", label: "Uptime", icon: "⚡" },   // Added Bolt Icon
  ]

  return (
    <section className="stats-section">
      {/* Background Glow specific to stats area */}
      <div className="stats-glow"></div>

      <div className="stats-container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="card-shine"></div> {/* Hover Shine Effect */}
              
              <div className="stat-icon-wrapper">
                <span className="stat-icon">{stat.icon}</span>
              </div>
              
              <div className="stat-content">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
