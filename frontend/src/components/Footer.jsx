import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState(null);

  const socialLinks = [
    { id: "github", label: "GitHub", url: "https://github.com/infoshare" },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com/company/infoshare",
    },
    { id: "twitter", label: "Twitter", url: "https://twitter.com/infoshare" },
  ];

  const footerLinks = {
    Product: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Security", href: "#security" },
      { label: "Roadmap", href: "#roadmap" },
    ],
    Company: [
      { label: "About Us", href: "#about" },
      { label: "Blog", href: "#blog" },
      { label: "Careers", href: "#careers" },
      { label: "Contact", href: "#contact" },
    ],
    Resources: [
      { label: "Documentation", href: "#docs" },
      { label: "API Docs", href: "#api" },
      { label: "Community", href: "#community" },
      { label: "Support", href: "#support" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cookie Policy", href: "#cookies" },
      { label: "Disclaimer", href: "#disclaimer" },
    ],
  };

  // Newsletter subscribe via EmailJS
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subscribeEmail.trim()) return;

    setSubscribeStatus("submitting");

    const SERVICE_ID = "service_dmv2o1v";
    const NEWSLETTER_TEMPLATE_ID = "template_2568mt5"; // use your auto‑reply template for newsletter
    const PUBLIC_KEY = "0Q9iHKrARAi7v12yF";

    emailjs
      .send(
        SERVICE_ID,
        NEWSLETTER_TEMPLATE_ID,
        {
          // MUST match variables in template_2568mt5
          email: subscribeEmail, // e.g. {{email}} in template
        },
        PUBLIC_KEY
      )
      .then(() => {
        setSubscribeStatus("success");
        setSubscribeEmail("");
        setTimeout(() => setSubscribeStatus(null), 3000);
      })
      .catch((err) => {
        console.error("Newsletter error:", err);
        setSubscribeStatus("error");
        setTimeout(() => setSubscribeStatus(null), 3000);
      });
  };

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <div className="newsletter-header">
              <div className="newsletter-icon">📧</div>
              <div>
                <h3>Subscribe to Our Newsletter</h3>
                <p>
                  Get the latest healthcare information and updates directly in
                  your inbox
                </p>
              </div>
            </div>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={subscribeEmail}
                onChange={(e) => setSubscribeEmail(e.target.value)}
                className="newsletter-input"
                required
              />
              <button
                type="submit"
                className="newsletter-btn"
                disabled={subscribeStatus === "submitting"}
              >
                {subscribeStatus === "submitting"
                  ? "Subscribing..."
                  : "Subscribe"}
              </button>
            </form>
            {subscribeStatus === "success" && (
              <p className="subscribe-success">✓ Thanks for subscribing!</p>
            )}
            {subscribeStatus === "error" && (
              <p className="subscribe-error">
                Something went wrong. Please try again.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-container">
          {/* Brand Section */}
          <div className="footer-section footer-brand">
            <div className="brand-header">
              <span className="brand-icon">💚</span>
              <h4>InfoShare</h4>
            </div>
            <p className="brand-description">
              Healthcare Information at Your Fingertips. Powered by AI and built
              by developers who care.
            </p>
            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  title={social.label}
                >
                  {social.id === "github" && (
                    <svg
                      className="social-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  )}
                  {social.id === "linkedin" && (
                    <svg
                      className="social-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.424-.103.249-.129.597-.129.946v5.435h-3.554s.05-8.736 0-9.646h3.554v1.364c.43-.658 1.19-1.595 2.897-1.595 2.117 0 3.704 1.385 3.704 4.362v5.515zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.705 0-.948.77-1.71 1.919-1.71 1.14 0 1.91.759 1.925 1.71 0 .947-.785 1.705-1.929 1.705zm1.582 11.597H3.635V9.859h3.284v10.593zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  )}
                  {social.id === "twitter" && (
                    <svg
                      className="social-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M23.953 4.57a10 10 0 002.856-3.708c-3.080 1.373-6.235 2.440-9.885 2.936a4.92 4.92 0 00-8.664 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417a9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-section footer-links-group">
              <h5>{category}</h5>
              <ul className="footer-links-list">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="footer-stats">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">5K+</div>
            <div className="stat-label">Questions Answered</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Available</div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="footer-bottom-top-row">
            <div className="footeropyright-wrapper">
              <div className="copyright-badge">
                <span className="copyright-year">
                  {currentYear}
                </span>
                <span className="copyright-text">
                  © <span className="brand-name">InfoShare</span>
                </span>
              </div>
            </div>

            <div className="footer-tech-wrapper">
              <div className="tech-stack-compact">
                <div className="tech-tags-row">
                  <span className="tech-tag-dot">●</span>
                  <span className="tech-tag-item">React</span>
                  <span className="tech-tag-dot">●</span>
                  <span className="tech-tag-item">RAG</span>
                  <span className="tech-tag-dot">●</span>
                  <span className="tech-tag-item">AI</span>
                  <span className="tech-tag-dot">●</span>
                  <span className="tech-tag-item">Healthcare</span>
                </div>
              </div>
            </div>

            <div className="footer-location-wrapper">
              <div className="location-pill">
                <span className="location-flag">🇳🇵</span>
                <span className="location-text">Made in Nepal</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom-divider"></div>
          <div className="footer-bottom-bottom-row">
            <div className="school-info-pill">
              <span className="school-icon-inline">🎓</span>
              <span className="school-info-text">
                Sagarmatha Engineering College • Computer Engineering, 3rd
                Semester
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
