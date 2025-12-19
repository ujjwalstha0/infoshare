import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import authService from "../services/authservice";
import { useAuth } from "../context/AuthContext";


export function Signup({ setCurrentSection, setAuthMode }) {
  // --- ORIGINAL LOGIC RESTORED ---
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Traditional Email/Password Signup (frontend only)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Name is required";
    else if (formData.name.length < 2)
      newErrors.name = "Name must be at least 2 characters";

    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const userData = {
        name: formData.name,
        email: formData.email,
        provider: "email",
      };
      login(userData);
      setCurrentSection("home");
    }, 1500);
  };

  // Google OAuth Signup Handler
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      console.log("🔄 Google token received, sending to backend...");

      const response = await authService.loginWithGoogle(
        credentialResponse.credential
      );

      console.log("✅ BACKEND RESPONSE:", response);

      // If this Google email already exists, block signup and go to login
      if (response.is_new_user === false) {
        setErrors({
          google:
            "This Google account is already registered. Redirecting you to login...",
        });
        setAuthMode("login"); // <--- switch to login tab
        return;
      }

      const userData = {
        name: response.name || response.email.split("@")[0],
        email: response.email,
        picture: response.picture,
        provider: "google",
      };

      console.log("✅ USER DATA TO STORE:", userData);

      login(userData);
      setCurrentSection("home");
    } catch (error) {
      console.error("❌ Google signup failed:", error);
      setErrors({
        google: "Failed to sign up with Google. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    console.error("❌ Google login error");
    setErrors({ google: "Google sign up failed. Please try again." });
  };

  const passwordStrength = formData.password
    ? formData.password.length < 6
      ? "weak"
      : formData.password.length < 10
      ? "medium"
      : "strong"
    : null;
  // --- END ORIGINAL LOGIC ---

  return (
    <div className="auth-page" id="signup-page">
      <div className="auth-container-full">
        <div className="auth-wrapper-full">
          {/* LEFT SIDE - FORM */}
          <div className="auth-form-section">
            <div className="auth-header">
              <div className="brand-logo">🏥 InfoShare</div>
              <h1>Get Started</h1>
              <p>Create your account now to unlock full access.</p>
            </div>

            {errors.google && (
              <div className="error-alert">
                <span className="error-icon">⚠️</span>
                {errors.google}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-group">
                  <span className="input-icon">👤</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`form-input ${errors.name ? "input-error" : ""}`}
                  />
                </div>
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-group">
                  <span className="input-icon">✉️</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className={`form-input ${errors.email ? "input-error" : ""}`}
                  />
                </div>
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <div className="input-group">
                    <span className="input-icon">🔒</span>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••"
                      className={`form-input ${errors.password ? "input-error" : ""}`}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm</label>
                  <div className="input-group">
                    <span className="input-icon">🔐</span>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••"
                      className={`form-input ${errors.confirmPassword ? "input-error" : ""}`}
                    />
                  </div>
                </div>
              </div>

              {errors.password && <span className="error-msg">{errors.password}</span>}
              {errors.confirmPassword && <span className="error-msg">{errors.confirmPassword}</span>}

              {passwordStrength && (
                <div className="password-strength">
                  <div className="strength-bars">
                    <div className={`strength-bar ${passwordStrength}`}></div>
                    <div className={`strength-bar ${passwordStrength === "strong" ? "active" : ""}`}></div>
                    <div className={`strength-bar ${passwordStrength === "strong" ? "active" : ""}`}></div>
                  </div>
                  <span className={`strength-text strength-${passwordStrength}`}>
                    {passwordStrength === "weak" ? "Weak" : passwordStrength === "medium" ? "Medium" : "Strong"}
                  </span>
                </div>
              )}

              <button type="submit" className="auth-btn-primary" disabled={loading}>
                {loading ? <span className="btn-spinner"></span> : "Create Account"}
              </button>
            </form>

            <div className="auth-divider">
              <span>OR JOIN WITH</span>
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
              <p>Already have an account?</p>
              <button onClick={() => setAuthMode("login")} className="link-btn">
                Sign In Here
              </button>
            </div>
          </div>

          {/* RIGHT SIDE - ANIMATED VISUALS */}
          <div className="auth-info-section">
            <div className="floating-circle circle-3"></div>

            <div className="info-content">
              <h2>
                Secure & Intelligent
                <br />
                Health Data
              </h2>
              <p>
                Your health journey starts here. Secure storage, AI insights, and
                instant access.
              </p>

              <div className="glass-feature-list">
                <div className="feature-item">
                  <span className="check-badge">✓</span>
                  <span>Unlimited AI Queries</span>
                </div>
                <div className="feature-item">
                  <span className="check-badge">✓</span>
                  <span>Bank-grade Security</span>
                </div>
                <div className="feature-item">
                  <span className="check-badge">✓</span>
                  <span>24/7 Expert Support</span>
                </div>
              </div>

              <div className="glass-card-simple">
                <span>🛡️ 100% Data Privacy Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
