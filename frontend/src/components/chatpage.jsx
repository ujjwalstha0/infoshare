import React, { useState, useEffect, useRef } from 'react';

// Typewriter Effect Component
const Typewriter = ({ text, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
        if (onComplete) onComplete();
      }
    }, 15);
    return () => clearInterval(timer);
  }, [text]);
  return <div className="ai-text-content">{displayedText}</div>;
};

export default function ChatPage({ 
  setCurrentSection,
  questionsAsked,
  onQuestionAsked,
  maxQuestions,
  isLoggedIn
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Get token from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('access_token');
    setToken(storedToken);
  }, []);

  const isLimitReached = !isLoggedIn && questionsAsked >= maxQuestions;

  const suggestions = [
    { icon: "🏥", text: "Which hospitals are covered by health insurance?" },
    { icon: "💊", text: "What medicines are available and what are the prices?" },
    { icon: "🔬", text: "What laboratory services are included in the coverage?" },
    { icon: "💰", text: "How much does a syringe cost?" }
  ];

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Toggle mobile sidebar
  const toggleMobileSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeMobileSidebar = () => {
    setSidebarOpen(false);
  };

  // New Chat Logic
  const handleNewChat = () => {
    if (window.confirm("Start a new chat? Current conversation will be cleared.")) {
      setMessages([]);
      setInput('');
      setIsTyping(false);
      setError(null);
      closeMobileSidebar();
    }
  };

  // Get AI Response
  const getAiResponse = async (message) => {
    try {
      if (isLoggedIn && !token) {
        throw new Error('No authentication token found. Please login again.');
      }

      if (isLoggedIn && token) {
        console.log('📤 Sending query to backend:', message);
        console.log('🔐 Using token:', token.substring(0, 20) + '...');

        const response = await fetch('http://localhost:8000/rag/query/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            query: message
          })
        });

        console.log('📊 Response status:', response.status);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.detail || `Server error: ${response.status}`);
        }

        const data = await response.json();
        console.log('✅ RAG Response received:', data);
        return data.answer;
      } else {
        return new Promise(resolve => {
          setTimeout(() => {
            resolve(`I'd be happy to help with "${message}"!\n\nTo get AI-powered answers from our database of 2,700+ insurance documents, please login to your account.\n\nAs a premium member, you'll get:\n• Instant answers about medicines and prices\n• Hospital and service information\n• Coverage details\n• And much more!`);
          }, 1500);
        });
      }
    } catch (err) {
      console.error('❌ Error:', err);
      
      let errorMessage = 'Failed to get response: ';
      
      if (err.message.includes('Failed to fetch')) {
        errorMessage += 'Cannot connect to backend. Make sure the server is running on http://localhost:8000';
      } else if (err.message.includes('401')) {
        errorMessage += 'Authentication failed. Please login again.';
      } else if (err.message.includes('503')) {
        errorMessage += 'RAG system is not ready. Please try again later.';
      } else {
        errorMessage += err.message;
      }
      
      throw new Error(errorMessage);
    }
  };

  const handleSendMessage = async (textToSend) => {
    const finalInput = textToSend || input;
    
    if (!finalInput.trim() || isLoading || isLimitReached) return;

    console.log('📝 Sending message:', finalInput);

    if (!isLoggedIn && questionsAsked >= maxQuestions) {
      setError('Daily limit reached. Please login for unlimited access.');
      return;
    }

    const userMessage = { text: finalInput, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    if (!isLoggedIn) onQuestionAsked();

    try {
      console.log('⏳ Waiting for AI response...');
      const responseText = await getAiResponse(finalInput);
      setIsLoading(false);
      setIsTyping(true);

      const aiMessage = { text: responseText, sender: 'ai', timestamp: new Date() };
      setMessages(prev => [...prev, aiMessage]);
      console.log('✅ Message added to chat');
    } catch (err) {
      console.error('❌ Chat error:', err);
      setError(err.message);
      setIsLoading(false);

      const errorMessage = {
        text: `❌ ${err.message}`,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      const sidebar = document.getElementById('mobileSidebar');
      const mobileHeader = document.querySelector('.mobile-header');
      
      if (sidebar && mobileHeader && !sidebar.contains(e.target) && !mobileHeader.contains(e.target)) {
        closeMobileSidebar();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="chat-layout">
      
      {/* MOBILE HEADER */}
      <div className="mobile-header">
        <div className="mobile-header-content">
          <button 
            className="mobile-back-btn" 
            onClick={() => setCurrentSection('home')}
            title="Go back to home"
          >
            ←
          </button>
          <span className="mobile-header-title">InfoShare AI</span>
        </div>
        <button 
          className="mobile-menu-btn" 
          id="mobileMenuBtn" 
          onClick={toggleMobileSidebar}
        >
          ☰
        </button>
      </div>

      {/* MOBILE SIDEBAR OVERLAY */}
      <div 
        className={`mobile-sidebar-overlay ${sidebarOpen ? 'active' : ''}`} 
        id="sidebarOverlay" 
        onClick={closeMobileSidebar}
      ></div>

      {/* MOBILE SIDEBAR */}
      <div 
        className={`mobile-sidebar ${sidebarOpen ? '' : 'hidden'}`} 
        id="mobileSidebar"
      >
        <div className="mobile-sidebar-close">
          <span style={{ fontWeight: 600, color: '#fff' }}>Menu</span>
          <button 
            className="mobile-sidebar-close-btn" 
            onClick={closeMobileSidebar}
          >
            ✕
          </button>
        </div>
        
        <button 
          className="nav-item active" 
          onClick={handleNewChat}
        >
          <span>💬</span> New Chat
        </button>
        
        <button 
          className="nav-item" 
          onClick={() => {
            setCurrentSection('home');
            closeMobileSidebar();
          }}
        >
          <span>🏠</span> Back to Home
        </button>

        <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {isLoggedIn ? (
            <div className="user-badge premium">
              <span>👑 Premium Member</span>
              <small>Unlimited Access</small>
            </div>
          ) : (
            <div className="usage-meter">
              <div className="meter-label">
                <span>Free Plan</span>
                <span>{questionsAsked}/{maxQuestions}</span>
              </div>
              <div className="meter-bar">
                <div className="meter-fill" style={{width: `${(questionsAsked/maxQuestions)*100}%`}}></div>
              </div>
              {isLimitReached && <small className="limit-warning">⚠️ Limit Reached</small>}
            </div>
          )}
        </div>
      </div>
      
      {/* Desktop Sidebar */}
      <div className="chat-sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">⚡</div>
          <span>InfoShare AI</span>
        </div>
        
        <button className="nav-item active" onClick={handleNewChat}>
          <span>💬</span> New Chat
        </button>
        
        <button className="nav-item" onClick={() => setCurrentSection('home')}>
          <span>🏠</span> Back to Home
        </button>
        
        <div className="sidebar-footer">
          {isLoggedIn ? (
             <div className="user-badge premium">
               <span>👑 Premium Member</span>
               <small>Unlimited Access</small>
             </div>
          ) : (
             <div className="usage-meter">
               <div className="meter-label">
                 <span>Free Plan</span>
                 <span>{questionsAsked}/{maxQuestions}</span>
               </div>
               <div className="meter-bar">
                 <div className="meter-fill" style={{width: `${(questionsAsked/maxQuestions)*100}%`}}></div>
               </div>
               {isLimitReached && <small className="limit-warning">⚠️ Limit Reached</small>}
             </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main">
        
        {/* Messages Area */}
        <div className="messages-container">
          
          {/* Welcome Screen */}
          {messages.length === 0 && (
            <div className="welcome-screen">
              <div className="welcome-icon">✨</div>
              <h2>Good evening! 👋</h2>
              <p>I'm your health insurance assistant. Ask me anything about medicines, hospitals, services, and coverage.</p>
              {isLoggedIn && (
                <p className="premium-badge">
                  🟢 Connected to 2,700+ insurance documents
                </p>
              )}
              <div className="suggestions-grid">
                {suggestions.map((s, i) => (
                  <button 
                    key={i} 
                    className="suggestion-card" 
                    onClick={() => handleSendMessage(s.text)}
                    disabled={isLimitReached}
                  >
                    <span className="s-icon">{s.icon}</span>
                    <span className="s-text">{s.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="error-banner">
              <span>⚠️</span>
              <span>{error}</span>
              <button 
                className="close-error" 
                onClick={() => setError(null)}
              >
                ✕
              </button>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg, index) => (
            <div key={index} className={`message-row ${msg.sender}`}>
              {msg.sender === 'ai' && <div className="avatar ai-avatar">🤖</div>}
              <div className="message-bubble">
                {msg.sender === 'ai' && index === messages.length - 1 && isTyping ? (
                  <Typewriter text={msg.text} onComplete={() => setIsTyping(false)} />
                ) : (
                   <div className="text-content">{msg.text}</div>
                )}
                <div className="msg-time">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              {msg.sender === 'user' && <div className="avatar user-avatar">👤</div>}
            </div>
          ))}

          {isLoading && (
            <div className="message-row ai">
              <div className="avatar ai-avatar">🤖</div>
              <div className="message-bubble loading-bubble">
                <div className="typing-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} style={{ height: "1px" }} />
        </div>

        {/* Input Area */}
        <div className="input-area-wrapper">
          {isLimitReached && (
             <div className="limit-lock-overlay">
               <div className="lock-content">
                 <span className="lock-icon">🔒</span>
                 <h3>Daily Limit Reached</h3>
                 <p>You've used {maxQuestions} free questions today.</p>
                 <p>Join our community for unlimited health assistance and access to 2,700+ insurance documents.</p>
                 <button className="upgrade-btn" onClick={() => setCurrentSection('auth')}>
                   ✨ Login to Continue
                 </button>
               </div>
             </div>
          )}

          <form 
            className="chat-input-bar" 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
          >
            <input
              type="text"
              placeholder={isLimitReached ? "Limit Reached - Login to Continue" : "Ask about medicines, hospitals, services..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLimitReached || isLoading}
            />
            <button 
              type="submit" 
              className="send-btn" 
              disabled={!input.trim() || isLimitReached}
              title={isLimitReached ? "Daily limit reached" : "Send message"}
            >
              ➤
            </button>
          </form>

          {!isLoggedIn && !isLimitReached && (
            <div className="free-tier-hint">
              <span>💡</span> Free tier: {maxQuestions - questionsAsked} questions remaining today
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
