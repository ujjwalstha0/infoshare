import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";

export function HeroSection({ setCurrentSection }) {
  const { user } = useAuth();
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const [typingText, setTypingText] = useState("Healthcare");
  const words = ["Healthcare", "Insurance", "Medicine", "Diagnosis"];

  // 1. Dynamic Typewriter Effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % words.length;
      setTypingText(words[index]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // 2. Mouse Glow & Parallax Effect
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const rect = hero.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      
      hero.style.setProperty("--mouse-x", `${x}px`);
      hero.style.setProperty("--mouse-y", `${y}px`);

      const moveX = (clientX - window.innerWidth / 2) * 0.01;
      const moveY = (clientY - window.innerHeight / 2) * 0.01;
      hero.style.setProperty("--parallax-x", `${moveX}px`);
      hero.style.setProperty("--parallax-y", `${moveY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 3. 3D Card Tilt Effect
  const handleCardMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleCardLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    }
  };

  // ✅ FIXED: Direct redirect to Chat Page (removed scrolling)
  const handleStartAsking = () => {
    setCurrentSection("chat");
  };

  return (
    <div className="hero-wrapper" ref={heroRef}>
      {/* Background FX */}
      <div className="hero-noise"></div>
      <div className="hero-grid"></div>
      <div className="mouse-glow"></div>
      
      {/* ANIMATED PEOPLE */}
      <div className="animated-people">
        <div className="floating-item doctor-1">👨‍⚕️</div>
        <div className="floating-item doctor-2">👩‍⚕️</div>
        <div className="floating-item patient-1">🧑</div>
        <div className="floating-item patient-2">👩</div>
        <div className="floating-item nurse-1">🧑‍⚕️</div>
        <div className="floating-item elder-1">🧓</div>
        <div className="floating-item child-1">🧒</div>
        
        <div className="floating-item nepali-man">🇳🇵</div>
        <div className="floating-item temple">🛕</div>
        <div className="floating-item mountain">🏔️</div>
      </div>

      <div className="hero-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      <div className="hero-container">
        {/* --- LEFT CONTENT --- */}
        <div className="hero-content">
          <div className="badge-wrapper">
            <div className="hero-badge">
              <span className="pulse-status"></span>
              <span className="badge-text">🇳🇵 Proudly Serving Nepal</span>
            </div>
          </div>

          <h1 className="hero-title">
            Your Intelligent <br />
            <span className="gradient-text-anim" key={typingText}>
              {typingText}
            </span>
            <br /> Assistant
          </h1>

          <p className="hero-description">
            Experience the future of medical assistance. Get instant, verified answers
            about hospitals, medicines, and lab tests powered by advanced 
            neural networks and real-time data.
          </p>

          <div className="hero-cta-group">
            <button 
              className="btn-premium btn-primary"
              onClick={handleStartAsking}
            >
              <span className="btn-text">Start Asking</span>
              <div className="btn-shine"></div>
              <svg viewBox="0 0 24 24" fill="none" className="btn-icon">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            {!user && (
              <button 
                className="btn-premium btn-glass"
                onClick={() => setCurrentSection("auth")}
              >
                <span className="btn-text">Sign Up Free</span>
              </button>
            )}
          </div>

          <div className="trust-metrics">
            <div className="metric-item">
              <span className="metric-value">10k+</span>
              <span className="metric-label">Active Users</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <span className="metric-value">99.9%</span>
              <span className="metric-label">Uptime</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <span className="metric-value">4.9</span>
              <span className="metric-label">★ Rating</span>
            </div>
          </div>
        </div>

        {/* --- RIGHT VISUAL --- */}
        <div 
          className="hero-visual"
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
        >
          <div className="glass-card-3d" ref={cardRef}>
            <div className="card-shine"></div>
            <div className="card-header">
              <div className="icon-box">
                <span className="icon">🩺</span>
              </div>
              <div className="header-text">
                <h3>Health Insights</h3>
                <span className="status-badge">● Live Updates</span>
              </div>
            </div>

            <div className="grid-menu">
              {[
                {i:"🏥",l:"Hospitals"}, 
                {i:"💊",l:"Medicines"}, 
                {i:"🔬",l:"Lab Tests"}, 
                {i:"🚑",l:"Emergency"}
              ].map((item, idx) => (
                <div className="grid-item" key={idx}>
                  <div className="item-bg"></div>
                  <span className="grid-icon">{item.i}</span>
                  <span className="grid-label">{item.l}</span>
                </div>
              ))}
            </div>

            <div className="card-footer">
              <div className="ai-processing">
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
              </div>
              <span>AI Engine Processing...</span>
            </div>

            {/* Floating Elements */}
            <div className="float-pill pill-1">
              <span>💉 Vaccination Schedules</span>
            </div>
            <div className="float-pill pill-2">
              <span>🏥 Bed Availability</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
