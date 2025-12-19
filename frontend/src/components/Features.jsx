import React from "react"

export function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered",
      description: "Powered by Google Gemini for intelligent responses"
    },
    {
      icon: "📊",
      title: "RAG Technology",
      description: "Retrieval Augmented Generation for accurate data"
    },
    {
      icon: "🔍", // Added missing icon
      title: "Vector Search",
      description: "ChromaDB semantic similarity search"
    },
    {
      icon: "⚡", // Added missing icon
      title: "Real-Time",
      description: "Instant answers from 2,700+ documents"
    },
    {
      icon: "🏥", // Added missing icon
      title: "Healthcare Data",
      description: "Hospitals, medicines, services, lab tests"
    },
    {
      icon: "📱", // Added missing icon
      title: "Responsive",
      description: "Works on desktop, tablet, and mobile"
    }
  ]

  return (
    <section className="features-section">
      <div className="feature-background-glow"></div>
      
      <div className="features-container">
        <div className="section-header">
          <div className="section-label">CAPABILITIES</div>
          <h2>Powerful Features</h2>
          <p className="section-subtitle">
            Advanced technology to help you navigate Nepal's healthcare system.
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="card-shine"></div>
              
              <div className="feature-icon-wrapper">
                <div className="feature-icon">{feature.icon}</div>
              </div>
              
              <div className="feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>

              {/* Decorative corner accent */}
              <div className="feature-accent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
