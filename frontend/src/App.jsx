import React, { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'
import { Navigation } from './components/Navigation'
import { UserProfile } from './components/UserProfile'
import { AuthWrapper } from './components/AuthWrapper'
import ChatPage from './components/chatpage'
import { HeroSection } from './components/HeroSection'
import { Statistics } from './components/Statistics'
import { Features } from './components/Features'
import { CaseStudies } from './components/CaseStudies'
import { Testimonials } from './components/Testimonials'
import { Blog } from './components/Blog'
import { Team } from './components/Team'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import EditProfile from './components/editprofile'
import SplashScreen from './components/SplashScreen'
import AdminLayout from './admin/AdminLayout' // Make sure path matches casing

// CSS imports
import './style/index.css'
import './style/variables.css'
import './style/base.css'
import './style/typography.css'
import './style/buttons.css'
import './style/forms.css'
import './style/badges.css'
import './style/navigation.css'
import './style/layouts.css'
import './style/utilities.css'
import './style/profile.css'
import './style/herosection.css'
import './style/chatpage.css'
import './style/footer.css'
import './style/team.css'
import './style/blog.css'
import './style/login.css'
import './style/signup.css'
import './style/contact.css'
import './style/testimonials.css'
import './style/casestudies.css'
import './style/statistics.css'
import './style/features.css'
import './style/splashscreen.css'
import './style/responsive.css';

function App() {
  const { user, isLoggedIn, logout, loading } = useAuth()
  const [currentSection, setCurrentSection] = useState('home')
  const [questionsAsked, setQuestionsAsked] = useState(0)
  const [authMode, setAuthMode] = useState('login')
  
  // State to control Splash Screen visibility
  const [showSplash, setShowSplash] = useState(true);

  // 1️⃣ DEFINE ADMIN EMAILS HERE
  // Replace these with your actual admin email addresses
  const ADMIN_EMAILS = ["admin@infoshare.com", "ujjwal@gmail.com", "ujjwal20070728@gmail.com"];

  // 2️⃣ CHECK IF CURRENT USER IS ADMIN
  const isAdmin = isLoggedIn && user?.email && ADMIN_EMAILS.includes(user.email);

  const MAX_QUESTIONS = 5

  useEffect(() => {
    try {
      const savedQuestions = sessionStorage.getItem('questionsAsked')
      if (savedQuestions) {
        setQuestionsAsked(parseInt(savedQuestions, 10))
      }
    } catch (e) {
      console.warn('Could not access sessionStorage', e)
    }
  }, [])

  useEffect(() => {
    try {
      sessionStorage.setItem('questionsAsked', questionsAsked.toString())
    } catch (e) {
      console.warn('Could not save to sessionStorage', e)
    }
  }, [questionsAsked])

  const handleQuestionAsked = () => {
    setQuestionsAsked(prev => prev + 1)
  }

  const handleLogout = () => {
    logout()
    setCurrentSection('home')
    setQuestionsAsked(0)
    try {
      sessionStorage.removeItem('questionsAsked')
    } catch (e) {
      console.warn('Could not clear sessionStorage', e)
    }
  }
  
  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading InfoShare...</p>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="animated-bg"></div>

      {/* ✅ HIDE NAVBAR ON CHAT AND ADMIN PAGES */}
      {currentSection !== 'chat' && currentSection !== 'admin' && (
        <Navigation
          currentSection={currentSection}
          setCurrentSection={setCurrentSection}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={handleLogout}
          user={user}
          isAdmin={isAdmin} // 3️⃣ PASS ADMIN STATUS TO NAV
        />
      )}

      <main className="main-content">
        {/* ✅ SECURE ADMIN PANEL SECTION */}
        {currentSection === 'admin' ? (
          isAdmin ? (
            <AdminLayout setCurrentSection={setCurrentSection} />
          ) : (
            // Redirect non-admins back to home immediately if they try to access
            (() => {
               // You can't call setState directly in render, so we render home instead
               // Ideally use useEffect for redirect, but for this structure:
               return (
                 <>
                   <div className="container" style={{paddingTop: '100px', textAlign:'center'}}>
                     <h2>Access Denied</h2>
                     <button className="btn-primary" onClick={() => setCurrentSection('home')}>Return Home</button>
                   </div>
                 </>
               )
            })()
          )
        ) : currentSection === 'auth' && !isLoggedIn ? (
          <AuthWrapper
            setCurrentSection={setCurrentSection}
            authMode={authMode}
            setAuthMode={setAuthMode}
          />
        ) : (
          <>
            {currentSection === 'profile' && isLoggedIn && (
              <UserProfile setCurrentSection={setCurrentSection} />
            )}

            {currentSection === 'edit-profile' && isLoggedIn && <EditProfile />}

            {currentSection === 'home' && (
              <>
                <div className="container">
                  <HeroSection setCurrentSection={setCurrentSection} />
                </div>
                <Statistics />
                <Features />
                <CaseStudies setCurrentSection={setCurrentSection} />
                <Testimonials />
              </>
            )}

            {currentSection === 'chat' && (
              <ChatPage
                setCurrentSection={setCurrentSection}
                questionsAsked={questionsAsked}
                onQuestionAsked={handleQuestionAsked}
                maxQuestions={MAX_QUESTIONS}
                isLoggedIn={isLoggedIn}
              />
            )}

            {currentSection === 'blog' && <Blog />}
            {currentSection === 'team' && <Team />}

            {currentSection === 'contact' && (
              <Contact
                setCurrentSection={setCurrentSection}
                setAuthMode={setAuthMode}
              />
            )}
          </>
        )}
      </main>

      {/* ✅ FOOTER CONTROL */}
      {['home'].includes(currentSection) && (
        <Footer />
      )}
       
    </div>
  )
}

export default App
