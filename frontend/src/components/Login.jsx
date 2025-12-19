import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import authService from "../services/authservice";
import { useAuth } from "../context/AuthContext";


export function Login({ setCurrentSection, setAuthMode }) {
  // --- ORIGINAL LOGIC RESTORED ---
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Email/password login (frontend only)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const userData = {
        name: formData.email.split("@")[0],
        email: formData.email,
        provider: "email",
      };
      login(userData);
      setCurrentSection("home");
    }, 1500);
  };

  // Google OAuth Login Handler
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);

      const response = await authService.loginWithGoogle(
        credentialResponse.credential
      );

      // If no account exists yet, send user to signup flow
      if (response.is_new_user === true) {
        setErrors({
          google:
            "No account found for this Google email. Redirecting you to signup...",
        });
        setAuthMode("signup"); // <--- switch to signup tab
        return;
      }

      const userData = {
        name: response.name || response.email.split("@")[0],
        email: response.email,
        picture: response.picture,
        provider: "google",
      };

      login(userData);
      setCurrentSection("home");
    } catch (error) {
      console.error("Google login failed:", error);
      setErrors({ google: "Failed to login with Google. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setErrors({ google: "Google login failed. Please try again." });
  };
  // --- END ORIGINAL LOGIC ---

  return (
    <div className="auth-page" id="login-page">
      <div className="auth-container-full">
        <div className="auth-wrapper-full">
          {/* LEFT SIDE - FORM */}
          <div className="auth-form-section">
            <div className="auth-header">
              <div className="brand-logo">🏥 InfoShare</div>
              <h1>Welcome Back</h1>
              <p>Sign in to continue to InfoShare</p>
            </div>

            {errors.google && (
              <div className="error-alert">
                <span className="error-icon">⚠️</span>
                {errors.google}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-group">
                  <span className="input-icon">✉️</span>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`form-input ${errors.email ? "input-error" : ""}`}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                </div>
                {errors.email && (
                  <span className="error-msg" id="email-error">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-group">
                  <span className="input-icon">🔒</span>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`form-input ${errors.password ? "input-error" : ""}`}
                    aria-describedby={errors.password ? "password-error" : undefined}
                  />
                </div>
                <div className="password-footer">
                  {errors.password && (
                    <span className="error-msg" id="password-error">
                      {errors.password}
                    </span>
                  )}
                  <a href="#forgot" className="forgot-link">
                    Forgot?
                  </a>
                </div>
              </div>

              <div className="form-group remember-me-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="checkbox-input"
                  />
                  <span className="checkbox-custom"></span>
                  Remember me for 30 days
                </label>
              </div>

              <button
                type="submit"
                className="auth-btn-primary"
                disabled={loading}
              >
                {loading ? <span className="btn-spinner"></span> : "Sign In"}
              </button>
            </form>

            <div className="auth-divider">
              <span>OR CONTINUE WITH</span>
            </div>

            <div className="social-login">
              <div className="google-btn-wrapper">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                />
              </div>
            </div>

            {/* ENHANCED FOOTER UI */}
            <div className="auth-footer-box">
              <p>New to InfoShare?</p>
              <button
                onClick={() => setAuthMode("signup")}
                className="link-btn"
              >
                Create Free Account
              </button>
            </div>
          </div>

          {/* RIGHT SIDE - ANIMATED VISUALS */}
          <div className="auth-info-section">
            <div className="floating-circle circle-1"></div>
            <div className="floating-circle circle-2"></div>

            <div className="info-content">
              <h2>
                Smart Healthcare
                <br />
                at Your Fingertips
              </h2>
              <p>
                Join thousands of users utilizing AI for better health
                decisions.
              </p>

              <div className="glass-feature-card">
                <div className="feature-icon">🏥</div>
                <div className="feature-text">
                  <strong>Hospital Finder</strong>
                  <span>Locate best care nearby</span>
                </div>
              </div>

              <div className="glass-feature-card" style={{ marginLeft: "2rem" }}>
                <div className="feature-icon">⚡</div>
                <div className="feature-text">
                  <strong>AI Analysis</strong>
                  <span>Instant report insights</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
