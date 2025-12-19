import React, { useState, useEffect, useCallback, useRef } from "react";

export function Blog() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [focusedChip, setFocusedChip] = useState(null);
  const searchRef = useRef(null);
  
  // ✅ FIX 1: Create a Ref to store array of chip buttons
  const chipsRef = useRef([]);

  const content = [
    {
      id: 1,
      type: "blog",
      title: "How RAG Technology Works",
      excerpt: "Understanding Retrieval Augmented Generation for healthcare insurance claims processing.",
      date: "Dec 10, 2025",
      category: "Technology",
      readingTime: "5 min",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      stats: { views: "1.2K", likes: "89" }
    },
    {
      id: 2,
      type: "blog",
      title: "The Future of Healthcare AI",
      excerpt: "AI transforming healthcare with predictive analytics and personalized treatment plans.",
      date: "Dec 8, 2025",
      category: "Healthcare",
      readingTime: "8 min",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=400&fit=crop",
      stats: { views: "2.8K", likes: "156" }
    },
    {
      id: 3,
      type: "blog",
      title: "Building InfoShare: Our Journey",
      excerpt: "Healthcare chatbot processing insurance claims 10x faster using RAG technology.",
      date: "Dec 5, 2025",
      category: "Development",
      readingTime: "12 min",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop",
      stats: { views: "3.4K", likes: "234" }
    },
    {
      id: 4,
      type: "document",
      title: "Health Insurance Board Guidelines 2082",
      pdfUrl: "https://www.hib.gov.np/content/247/the-details-of-the-first-service-points/#flipbook-flipbookContainer/1/",
      fileSize: "2.4 MB",
      category: "Documents",
      department: "स्वास्थ्य बिमा बोर्ड"
    },
    {
      id: 5,
      type: "document",
      title: "Citizen Charter 2082",
      pdfUrl: "https://www.hib.gov.np/content/247/the-details-of-the-first-service-points/#flipbook-flipbookContainer/1/",
      fileSize: "3.2 MB",
      category: "Documents",
      department: "मन्त्रिपरिषद् कार्यालय"
    },
    {
      id: 6,
      type: "document",
      title: "SSF Application Forms",
      pdfUrl: "https://www.hib.gov.np/content/247/the-details-of-the-first-service-points/#flipbook-flipbookContainer/1/",
      fileSize: "1.6 MB", 
      category: "Documents",
      department: "सामाजिक सुरक्षा कोष"
    }
  ];

  const categories = ["All", "Technology", "Healthcare", "Development", "Documents"];

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Reading progress
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      const progress = document.getElementById('readingProgress');
      if (progress) progress.style.transform = `scaleX(${scrolled / 100})`;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ✅ FIX 2: Safe Filtering (Prevents Crash)
  const filteredContent = content.filter(item => {
    const matchesCategory = activeFilter === "All" || item.category === activeFilter;
    
    // Check if property exists before calling toLowerCase()
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm || 
      (item.title && item.title.toLowerCase().includes(searchLower)) ||
      (item.excerpt && item.excerpt.toLowerCase().includes(searchLower)) ||
      (item.department && item.department.toLowerCase().includes(searchLower)); // Added department search
      
    return matchesCategory && matchesSearch;
  });

  const handleChipKeyDown = useCallback((e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (index + 1) % categories.length;
      setFocusedChip(next);
      // Use the ref array to focus
      chipsRef.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (index - 1 + categories.length) % categories.length;
      setFocusedChip(prev);
      chipsRef.current[prev]?.focus();
    }
  }, [categories.length]);

  if (loading) {
    return (
      <section className="blog-section">
        <div className="container">
          <div style={{textAlign: 'center', padding: '4rem'}}>
            <div className="loading-spinner"></div>
            <p style={{marginTop: '1rem', color: 'var(--color-text-secondary)'}}>Loading content...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="blog-section">
      <div className="reading-progress" id="readingProgress"></div>
      
      <div className="container">
        <header className="blog-header">
          <div className="blog-badge" role="alert">
            <span className="badge-icon">✨</span> Featured Content
          </div>
          <h1 className="blog-title">Insights & Resources</h1>
          <p className="blog-subtitle">
            Articles and Nepal government documents for healthcare, AI, and public services
          </p>
        </header>

        {/* ENHANCED FILTER CHIPS WITH KEYBOARD */}
        <div className="filter-chips" role="tablist">
          {categories.map((category, index) => {
            return (
              <button
                key={category}
                // ✅ FIX 3: Assign Ref correctly to array
                ref={(el) => (chipsRef.current[index] = el)}
                data-chip={category}
                className={`chip ${activeFilter === category ? 'active' : ''} ${focusedChip === index ? 'focus-visible' : ''}`}
                onClick={() => setActiveFilter(category)}
                onKeyDown={(e) => handleChipKeyDown(e, index)}
                onFocus={() => setFocusedChip(index)}
                role="tab"
                aria-selected={activeFilter === category}
                aria-controls="content-grid"
                tabIndex={focusedChip === index ? 0 : -1}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* INTELLIGENT SEARCH WITH DEBOUNCE VISUALS */}
        <div className="search-container">
          <div className="search-wrapper">
            <input 
              ref={searchRef}
              type="text" 
              placeholder="🔍 Search articles and documents..."
              value={searchTerm}
              onChange={(e) => {
                if(searchRef.current) searchRef.current.style.background = 'var(--color-surface)';
                setSearchTerm(e.target.value);
              }}
              className={`search-input ${searchTerm ? 'has-results' : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setSearchTerm('');
                  searchRef.current.blur();
                }
              }}
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => {
                  setSearchTerm('');
                  searchRef.current.focus();
                }}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
          {searchTerm && (
            <div className="search-results-count">
              Found {filteredContent.length} {filteredContent.length === 1 ? 'result' : 'results'}
            </div>
          )}
        </div>

        <div className="content-grid" id="content-grid" role="tabpanel">
          {filteredContent.map((item, idx) => (
            <article 
              key={item.id} 
              className={`content-card ${item.type}`}
              style={{ animationDelay: `${0.1 + idx * 0.08}s` }}
              tabIndex={0}
              role="article"
              aria-label={`${item.type === 'blog' ? 'Article' : 'Document'}: ${item.title}`}
            >
              <div className="card-image-wrapper">
                <div className="card-image">
                  {/* Using item.image for blog, or fallback pattern for docs */}
                  {item.image ? (
                    <img 
                      src={item.image} 
                      alt={item.title}
                      loading="lazy"
                      onLoad={(e) => e.target.parentElement.classList.add('image-loaded')}
                    />
                  ) : (
                    <div className="doc-placeholder-pattern">
                        {/* Placeholder for PDF docs that don't have images */}
                        <div style={{width:'100%', height:'100%', background: 'linear-gradient(135deg, #0f172a, #1e293b)'}}></div>
                    </div>
                  )}
                  <div className="image-overlay">
                    <span className="overlay-icon">
                      {item.type === 'blog' ? '👁️' : '📥'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="card-content">
                <div className="card-meta">
                  <span className="type-badge" role="img" aria-label={item.type}>
                    {item.type === 'blog' ? '📖' : '📋'}
                  </span>
                  <span className="category-tag" title={item.category}>{item.category}</span>
                </div>

                <h3 className="card-title">{item.title}</h3>
                <p className="card-excerpt">
                    {/* Safe fallback if excerpt is missing */}
                    {item.excerpt || (item.department ? `Department: ${item.department}` : "View document details.")}
                </p>

                {item.type === 'blog' ? (
                  <div className="blog-footer">
                    <div className="stats">
                      <span className="reading-time" title="Reading time">{item.readingTime}</span>
                      <span>•</span>
                      <span className="views" title="Total views">{item.stats?.views}</span>
                      <span className="likes" title="Likes" role="img" aria-label="likes">❤️ {item.stats?.likes}</span>
                    </div>
                    <div className="share-buttons" role="group" aria-label="Share options">
                      <button className="share-btn twitter" aria-label="Share on Twitter">🐦</button>
                      <button className="share-btn linkedin" aria-label="Share on LinkedIn">💼</button>
                    </div>
                  </div>
                ) : (
                  item.type === 'document' && (
                    <div className="doc-footer">
                      <div className="doc-info">
                        <span>{item.fileSize}</span>
                        {/* Assuming downloads might be missing in data, handled safely */}
                        <span className="downloads">↓ {item.downloads || '0'}</span>
                      </div>
                      
                      <a
                        href={item.pdfUrl}
                        download={item.title.replace(/[^a-zA-Z0-9]/g, '_') + '.pdf'}
                        className="download-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        📥 Download PDF
                      </a>
                    </div>
                  )
                )}
              </div>
            </article>
          ))}
        </div>

        {filteredContent.length === 0 && !loading && (
          <div className="empty-state" role="status" aria-live="polite">
            <div className="empty-icon">🔍</div>
            <h3>No content found</h3>
            <p>Try adjusting your search or filter options</p>
            <div className="empty-actions">
              <button 
                className="clear-filters" 
                onClick={() => {
                  setActiveFilter("All");
                  setSearchTerm("");
                  if(searchRef.current) searchRef.current.focus();
                }}
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
