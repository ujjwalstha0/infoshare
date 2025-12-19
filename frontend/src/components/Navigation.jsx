import React, { useState, useEffect } from "react";
import axios from "axios";

export function Navigation({
  currentSection,
  setCurrentSection,
  isLoggedIn,
  setIsLoggedIn,
  user: initialUser,
  isAdmin
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [user, setUser] = useState(initialUser);

  // 1. AUTH LOGIC
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token =
          sessionStorage.getItem("access_token") ||
          localStorage.getItem("access_token");

        if (!token) {
          setUser(null);
          return;
        }

        const response = await axios.get("http://localhost:8000/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(response.data);
      } catch (error) {
        if (error.response?.status === 401) {
          setIsLoggedIn(false);
          setUser(null);
          sessionStorage.removeItem("access_token");
          localStorage.removeItem("access_token");
        } else {
          console.error("Error fetching user data:", error.message);
        }
      }
    };

    if (isLoggedIn) {
      fetchUserData();
    } else {
      setUser(null);
    }
  }, [isLoggedIn, setIsLoggedIn]);

  // 2. SCROLL LOGIC
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3. HANDLERS
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentSection("home");
    setMobileMenuOpen(false);
    sessionStorage.removeItem("access_token");
    localStorage.removeItem("access_token");
  };

  const handleNavClick = (section) => {
    setCurrentSection(section);
    setMobileMenuOpen(false);
  };

  const getImageUrl = (picture) => {
    if (!picture) return "/default-avatar.png";
    if (picture.startsWith("http")) return picture;
    return `http://localhost:8000${picture}`;
  };

  const navItems = [
    { label: " Home", section: "home", icon: "🏠" },
    { label: " Chat", section: "chat", icon: "💬" },
    { label: " Blog", section: "blog", icon: "📖" },
    { label: " Team", section: "team", icon: "👥" },
    { label: " Contact", section: "contact", icon: "📞" }
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          {/* LOGO */}
          <div
            className="nav-left"
            onClick={() => handleNavClick("home")}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === "Enter" && handleNavClick("home")}
          >
            <div className="nav-logo-container">
              <div className="logo-icon-animated">📋</div>
              <div className="logo-text">
                <span className="logo-brand">InfoShare</span>
                <span className="logo-tagline">Healthcare</span>
              </div>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <div className="nav-menu">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => handleNavClick(item.section)}
                onMouseEnter={() => setHoveredItem(item.section)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`nav-link ${
                  currentSection === item.section ? "active" : ""
                } ${hoveredItem === item.section ? "hovered" : ""}`}
              >
                <span className="nav-link-icon">{item.icon}</span>
                <span className="nav-link-text">
                  {item.label.split(" ")[1]}
                </span>
              </button>
            ))}

            {/* ADMIN BUTTON (Desktop) */}
            {isAdmin && (
              <button
                onClick={() => handleNavClick("admin")}
                className="nav-link admin-link"
              >
                <span className="nav-link-icon">⚡</span>
                <span className="nav-link-text">Admin</span>
              </button>
            )}
          </div>

          <div className="nav-divider"></div>

          {/* RIGHT SIDE (DESKTOP ONLY; HIDDEN ON MOBILE VIA CSS) */}
          <div className="nav-right">
            {isLoggedIn && user ? (
              <div className="nav-user-section">
                {/* PROFILE PILL */}
                <button
                  className="nav-profile-btn"
                  onClick={() => handleNavClick("profile")}
                  title="Go to profile"
                >
                  <div className="avatar-wrapper">
                    {user.picture ? (
                      <img
                        src={getImageUrl(user.picture)}
                        alt={user.name || "Profile"}
                        className="nav-avatar-img"
                      />
                    ) : (
                      <div className="avatar-placeholder">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                    )}
                    <span className="active-dot"></span>
                  </div>

                  <div className="nav-user-info">
                    <span className="nav-user-name">
                      {user.name ? user.name.split(" ")[0] : "User"}
                    </span>
                    <span className="nav-user-status">Online</span>
                  </div>
                </button>

                {/* LOGOUT BUTTON */}
                <button
                  onClick={handleLogout}
                  className="nav-logout-btn"
                  title="Sign out"
                >
                  🚪 Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick("auth")}
                className="nav-auth-btn"
              >
                <span className="auth-btn-icon">🔑</span>
                <span className="auth-btn-text">Sign In</span>
              </button>
            )}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className={`menu-toggle ${mobileMenuOpen ? "active" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-items">
              {navItems.map((item) => (
                <button
                  key={item.section}
                  onClick={() => handleNavClick(item.section)}
                  className={`mobile-menu-item ${
                    currentSection === item.section ? "active" : ""
                  }`}
                >
                  <span className="mobile-menu-icon">{item.icon}</span>
                  <span className="mobile-menu-label">{item.label}</span>
                </button>
              ))}

              {/* Admin Button Mobile */}
              {isAdmin && (
                <button
                  onClick={() => handleNavClick("admin")}
                  className={`mobile-menu-item ${
                    currentSection === "admin" ? "active" : ""
                  }`}
                >
                  <span className="mobile-menu-icon">⚡</span>
                  <span className="mobile-menu-label">⚡ Admin Panel</span>
                </button>
              )}

              {/* AUTH IN HAMBURGER */}
              {!isLoggedIn && (
                <button
                  onClick={() => handleNavClick("auth")}
                  className="mobile-menu-item auth-item"
                >
                  <span className="mobile-menu-icon">🔑</span>
                  <span className="mobile-menu-label">Sign In</span>
                </button>
              )}

              {isLoggedIn && user && (
                <>
                  <button
                    onClick={() => handleNavClick("profile")}
                    className="mobile-menu-item"
                  >
                    <span className="mobile-menu-icon">👤</span>
                    <span className="mobile-menu-label">Profile</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="mobile-menu-item"
                  >
                    <span className="mobile-menu-icon">🚪</span>
                    <span className="mobile-menu-label">Logout</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Spacer to prevent content overlap */}
      <div style={{ height: "80px", width: "100%" }} />
    </>
  );
}
