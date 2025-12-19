import React from "react"

export function CaseStudies({ setCurrentSection }) {
  const cases = [
    {
      id: 1,
      title: "Janakpur Health Initiative",
      result: "40% faster information access",
      icon: "🏥",
      desc: "Digital health records implementation in regional clinics reduced patient wait times significantly.",
      tags: ["Digital Health", "Rural"]
    },
    {
      id: 2,
      title: "Patient Education Program",
      result: "500+ patients served monthly",
      icon: "📚",
      desc: "AI-driven vernacular chatbots helped elderly patients understand prescriptions and health conditions.",
      tags: ["AI Chatbot", "Education"]
    },
    {
      id: 3,
      title: "Rural Healthcare Access",
      result: "Extended service to 10+ clinics",
      icon: "🌍",
      desc: "Telemedicine platform connecting remote health posts with central specialists for consultations.",
      tags: ["Telemedicine", "Access"]
    },
    {
      id: 4,
      title: "Insurance Claims Processing",
      result: "10x faster claim processing",
      icon: "📋",
      desc: "RAG-powered chatbot that processes health insurance claims and reduces administrative burden.",
      tags: ["RAG AI", "Automation"]
    },
    {
      id: 5,
      title: "Community Health Workers",
      result: "Training 200+ health workers",
      icon: "👥",
      desc: "Mobile app providing real-time health updates and training resources for frontline health workers.",
      tags: ["Mobile", "Training"]
    },
    {
      id: 6,
      title: "Disease Prediction System",
      result: "85% prediction accuracy",
      icon: "🔬",
      desc: "ML-based system predicting health outbreaks and disease patterns across Nepal regions.",
      tags: ["Machine Learning", "Analytics"]
    }
  ];

  const handleBlogNavigation = () => {
    if (setCurrentSection) {
      setCurrentSection('blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Split cases for two different marquee rows to create visual variety
  const row1 = [...cases, ...cases]; // Duplicate for seamless loop
  const row2 = [...cases.reverse(), ...cases.reverse()]; // Reverse & duplicate

  return (
    <section className="case-studies">
      <div className="case-background-glow"></div>
      
      <div className="case-container">
        <div className="section-label">SUCCESS STORIES</div>
        <h2>Real Impact, Real Results</h2>
        <p className="section-subtitle">
          See how InfoShare is transforming healthcare delivery across Nepal.
        </p>
      
        {/* MARQUEE CONTAINER START */}
        <div className="case-marquee-container">
          
          {/* Row 1: Scroll Left */}
          <div className="case-marquee-track scroll-left">
            {row1.map((c, i) => (
              <div key={`row1-${i}`} className="case-card">
                 <div className="card-shine"></div> {/* Shine Effect */}
                <div className="case-header">
                  <div className="case-icon">{c.icon}</div>
                  <div className="case-tags">
                    {c.tags.map((tag, idx) => (
                      <span key={idx} className="case-tag">{tag}</span>
                    ))}
                  </div>
                </div>
                
                <div className="case-body">
                  <h3>{c.title}</h3>
                  <p className="case-description">{c.desc}</p>
                </div>
                
                <div className="case-footer">
                  <div className="case-result">
                    <span className="result-value">{c.result}</span>
                  </div>
                  <button className="case-arrow-btn" aria-label="View case study">
                    →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Scroll Right */}
          <div className="case-marquee-track scroll-right">
            {row2.map((c, i) => (
              <div key={`row2-${i}`} className="case-card">
                <div className="card-shine"></div> {/* Shine Effect */}
                <div className="case-header">
                  <div className="case-icon">{c.icon}</div>
                  <div className="case-tags">
                    {c.tags.map((tag, idx) => (
                      <span key={idx} className="case-tag">{tag}</span>
                    ))}
                  </div>
                </div>
                
                <div className="case-body">
                  <h3>{c.title}</h3>
                  <p className="case-description">{c.desc}</p>
                </div>
                
                <div className="case-footer">
                  <div className="case-result">
                    <span className="result-value">{c.result}</span>
                  </div>
                  <button className="case-arrow-btn" aria-label="View case study">
                    →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
        {/* MARQUEE CONTAINER END */}

        {/* CTA to Blog */}
        <div className="case-studies-cta" style={{ marginTop: '60px' }}>
          <div className="cta-content">
            <h3>Want to dive deeper?</h3>
            <p>Read detailed case studies, implementation guides, and technical insights in our blog.</p>
          </div>
          
          <button className="cta-button" onClick={handleBlogNavigation}>
            Read Our Blog 📖
          </button>
        </div>
      </div>
    </section>
  )
}
