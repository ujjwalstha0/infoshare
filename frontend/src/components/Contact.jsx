import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { useAuth } from "../context/AuthContext";

export function Contact({ setAuthMode, setCurrentSection }) {
  const { user } = useAuth();
  const formRef = useRef();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;

    setStatus("submitting");

    const SERVICE_ID = "service_cxu6w9i";
    const ADMIN_TEMPLATE_ID = "template_7cr36ck";
    const USER_TEMPLATE_ID = "template_qsg07gv";
    const PUBLIC_KEY = "YkpyU3Aa9lg0PVM4A";

    const templateParams = {
      name: formData.name,
      email: formData.email,
      title: formData.subject,
      message: formData.message,
    };

    // 1) send notification to admin
    emailjs
      .send(SERVICE_ID, ADMIN_TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        // 2) send auto-reply to user
        return emailjs.send(
          SERVICE_ID,
          USER_TEMPLATE_ID,
          templateParams,
          PUBLIC_KEY
        );
      })
      .then(() => {
        setStatus("success");
        setFormData({
          name: user?.name || "",
          email: user?.email || "",
          subject: "",
          message: "",
        });
        setTimeout(() => setStatus(""), 4000);
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("error");
      });
  };

  const handleAuthRedirect = () => {
    if (setCurrentSection) setCurrentSection("auth");
    if (setAuthMode) setAuthMode("login");
  };

  const contactInfo = [
    {
      icon: "📍",
      title: "Headquarters",
      details: "Janakpur Dham, Dhanusha, Nepal",
      sub: "Open Mon-Fri, 9am - 5pm"
    },
    {
      icon: "📞",
      title: "Phone",
      details: "+977 980-0000000",
      sub: "Support available 24/7"
    },
    {
      icon: "✉️",
      title: "Email",
      details: "support@infoshare.com.np",
      sub: "We reply within 2 hours"
    }
  ];

  return (
    <section className="contact-section">
      <div className="contact-glow"></div>
      
      <div className="contact-container">
        
        {/* Header - Fixed Visibility & Centering */}
        <div className="section-header">
          <div className="section-label">GET IN TOUCH</div>
          <h2>We'd love to hear from you</h2>
          <p className="section-subtitle">
            Whether you need a demo, support, or just want to say hi, we are here for you.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* LEFT: Contact Information */}
          <div className="contact-info-card">
            <div className="info-header">
              <h3>Contact Information</h3>
              <p>Fill out the form or reach us directly via these channels.</p>
            </div>

            <div className="info-list">
              {contactInfo.map((item, idx) => (
                <div key={idx} className="info-item">
                  <div className="info-icon-box">
                    {item.icon}
                  </div>
                  <div className="info-content">
                    <h4>{item.title}</h4>
                    <p className="info-main">{item.details}</p>
                    <p className="info-sub">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative Status */}
            <div className="info-footer-deco">
               <div className="status-indicator">
                  <span className="status-dot pulse"></span>
                  <span>Support Team is <strong>Online</strong></span>
               </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="contact-form-card">
            
            {/* Auth Lock Overlay */}
            {!user && (
              <div className="auth-lock-overlay">
                <div className="lock-icon">🔒</div>
                <h3>Login to Message</h3>
                <p>Join our community to connect with support.</p>
                <button className="auth-btn" onClick={handleAuthRedirect}>
                  Sign Up / Login
                </button>
              </div>
            )}

            {/* Success Overlay */}
            {status === "success" && (
              <div className="success-overlay">
                <div className="checkmark-circle">✓</div>
                <h3>Message Sent!</h3>
                <p>We've sent a confirmation to {formData.email}</p>
              </div>
            )}

            <form 
              ref={formRef} 
              onSubmit={handleSubmit} 
              className={!user ? "blurred-form" : ""}
            >
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    disabled={!user}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="john@example.com" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    disabled={!user}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input 
                  type="text" 
                  name="subject" 
                  placeholder="How can we help?" 
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                  disabled={!user}
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea 
                  name="message" 
                  rows="5" 
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={!user}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="submit-btn" 
                disabled={!user || status === "submitting"}
              >
                {status === "submitting" ? 'Sending...' : 'Send Message 🚀'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
