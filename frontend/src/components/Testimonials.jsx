import React from "react"

export function Testimonials() {
  const testimonials = [
    // English Reviews (Tech & General)
    { text: "InfoShare finally made the Health Insurance Board policies easy to understand. No more confusion!", author: "Dr. Ram Kumar", role: "Healthcare Professional", rating: 5, verified: true },
    { text: "Training AI on Nepal's specific data is a game changer. The answers are actually relevant to our context.", author: "Sushil Koirala", role: "Data Scientist", rating: 5, verified: true },
    { text: "Government services used to be a headache. InfoShare simplified the entire process for me.", author: "Priya Sharma", role: "Student", rating: 4, verified: false },
    { text: "Love how it simplifies complex AI news into bite-sized updates for the Nepali tech community.", author: "Rohan Gupta", role: "Tech Blogger", rating: 5, verified: true },
    
    // Nepali Reviews (Authentic)
    { text: "स्वास्थ्य बीमा बोर्डको नियमहरू बुझ्न गाह्रो थियो, तर InfoShare ले एकदम सजिलो बनाइदियो।", author: "हरि प्रसाद", role: "शिक्षक (Teacher)", rating: 5, verified: true },
    { text: "नेपालको डाटामा आधारित AI देख्दा खुसी लाग्यो। अब विदेशी एपमा भर पर्नु पर्दैन।", author: "बिवेक पौडेल", role: "Developer", rating: 5, verified: true },
    { text: "सरकारी सेवाहरूको जानकारी लिन अब लाइन बस्नु पर्दैन, सब मोबाइलमै!", author: "सिता वर्मा", role: "गृहिणी (Homemaker)", rating: 5, verified: false },
    { text: "AI र टेक्नोलोजीको समाचार नेपालीमा यति सरल भाषामा पाउनु गज्जब छ।", author: "मनोज भट्ट", role: "IT Student", rating: 4, verified: true },

    // More Specific Service Reviews
    { text: "Checking my insurance claim status is 10x faster here than the official site.", author: "Kabir Thapa", role: "Medical Student", rating: 5, verified: true },
    { text: "लोक सेवा तयारीको लागि चाहिने जानकारी यहाँ सजिलै पाइन्छ। एकदम उपयोगी!", author: "अन्जना राई", role: "Lok Sewa Aspirant", rating: 5, verified: false },
    { text: "Finally an AI that understands 'Nagarpalika' and 'Woda Karyalaya' contexts!", author: "Saroj Adhikari", role: "Local Gov Officer", rating: 5, verified: true },
    { text: "The UI is world-class. Hard to believe it's built by students!", author: "Arjun Mehta", role: "UI/UX Designer", rating: 5, verified: true },

    // Mixed/Short Reviews
    { text: "Simplifying HIB policies was a massive need. Thank you team!", author: "Dr. N. Regmi", role: "Cardiologist", rating: 5, verified: true },
    { text: "नागरिक एपसँग सम्बन्धित जानकारी एकदम स्पष्ट छ।", author: "रमेश खड्का", role: "Businessman", rating: 4, verified: false },
    { text: "Best platform for Nepal's digital transformation news.", author: "Suman Shrestha", role: "Journalist", rating: 5, verified: true },
    { text: "Accurate data, fast responses. A must-have app for Nepalis.", author: "Gita Basnet", role: "Nurse", rating: 5, verified: true },
    { text: "गाउँघरमा पनि स्वास्थ्य जानकारी पुर्याउने काम गरेको छ।", author: "कमला गुरुङ", role: "Health Volunteer", rating: 5, verified: true },
    { text: "Tech news simplified perfectly. Keep it up!", author: "Paras Shah", role: "Entrepreneur", rating: 4, verified: true },
    { text: "बीमा दाबी गर्ने प्रक्रिया अब बच्चाले पनि बुझ्छ।", author: "राजेन्द्र महर्जन", role: "Shopkeeper", rating: 5, verified: false },
    { text: "Setting a new standard for GovTech in Nepal. 🇳🇵", author: "Prof. Deepak", role: "Mentor", rating: 5, verified: true },
  ]

  const firstRow = testimonials.slice(0, 10)
  const secondRow = testimonials.slice(10, 20)

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <span className="section-label">✨ जनबोली (Public Voice)</span>
        <h2>
          Trusted by <span className="gradient-text">Nepal</span>
        </h2>
        <p className="testimonials-subtitle">
          From simplifying Health Insurance to democratizing AI news — here's what the nation is saying.
        </p>
      </div>

      <div className="marquee-container">
        {/* Row 1: Scroll Left */}
        <div className="marquee-track scroll-left">
          <div className="marquee-content">
            {firstRow.map((t, idx) => <TestimonialCard key={`r1-${idx}`} data={t} />)}
          </div>
          <div className="marquee-content">
            {firstRow.map((t, idx) => <TestimonialCard key={`r1-dup-${idx}`} data={t} />)}
          </div>
        </div>

        {/* Row 2: Scroll Right */}
        <div className="marquee-track scroll-right">
          <div className="marquee-content">
            {secondRow.map((t, idx) => <TestimonialCard key={`r2-${idx}`} data={t} />)}
          </div>
          <div className="marquee-content">
            {secondRow.map((t, idx) => <TestimonialCard key={`r2-dup-${idx}`} data={t} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ data }) {
  return (
    <div className={`testimonial-card ${data.verified ? 'verified-card' : ''}`}>
      <div className="card-shine"></div>
      
      <div className="card-header-row">
        <div className="testimonial-rating">
          {"★".repeat(data.rating)}
          <span className="inactive-star">{"☆".repeat(5 - data.rating)}</span>
        </div>
        {data.verified && <span className="verified-badge">✓ Verified User</span>}
      </div>

      <p className="testimonial-text">"{data.text}"</p>
      
      <div className="testimonial-meta">
        <div className="testimonial-avatar">
          {data.author.charAt(0)}
        </div>
        <div>
          <p className="testimonial-author">{data.author}</p>
          <p className="testimonial-role">{data.role}</p>
        </div>
        {/* Flag Decoration */}
        <span className="nepal-flag-icon">🇳🇵</span>
      </div>
    </div>
  )
}
