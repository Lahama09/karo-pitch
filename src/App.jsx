import React from 'react'
import { Linkedin, Youtube, Instagram, ArrowUp } from 'lucide-react';
import './App.css'

function App() {
  const categories = [
    { id: 1, title: "D2C Brands", desc: "Homegrown consumer products." },
    { id: 2, title: "SaaS", desc: "Software solutions for global problems." },
    { id: 3, title: "MSMEs", desc: "Small businesses scaling to the next level." },
    { id: 4, title: "Tech", desc: "Innovations in AI, ML, and Hardware." }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* 1. Navbar */}
      <nav className="navbar">
        <h1 className="logo">KARO<span>PITCH</span></h1>
        <button className="apply-btn">Apply Now</button>
      </nav>

      {/* 2. Hero Section */}
      <header className="hero">
        <p className="subtitle">FOR FOUNDERS IN BHARAT</p>
        <h2>Pitch Your Startup to <br/> <span>India's Best Investors</span></h2>
        <p className="description">We bridge the gap between Tier-2 cities and the capital they need to grow.</p>
        <div className="hero-btns">
           <button className="apply-btn">Apply to Pitch</button>
           <button className="apply-btn secondary-btn">Explore Startups</button>
        </div>
      </header>
      
      {/* 3. About KaroStartup */}
      <section className="about-karo">
        <h3>About KaroStartup</h3>
        <p className="section-text">
          With 5+ years of storytelling, KaroStartup has empowered thousands of founders. 
          Karo Pitch is our mission to bring Bharat's innovation to the global stage.
        </p>
      </section>

      {/* 4. Who Can Apply? */}
      <section className="categories">
        <h3>Who Can Apply?</h3>
        <div className="grid">
          {categories.map((item) => (
            <div key={item.id} className="card">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. How it Works */}
      <section className="how-it-works">
        <h3>How It Works</h3>
        <div className="grid">
          <div className="step-card">
            <div className="step-num">1</div>
            <h4>Apply</h4>
            <p>Submit your pitch deck</p>
          </div>
          <div className="step-card">
            <div className="step-num">2</div>
            <h4>Shortlist</h4>
            <p>Get picked by KaroStartup</p>
          </div>
          <div className="step-card">
            <div className="step-num">3</div>
            <h4>Pitch</h4>
            <p>Present live to investors</p>
          </div>
          <div className="step-card">
            <div className="step-num">4</div>
            <h4>Scale</h4>
            <p>Raise funding and grow</p>
          </div>
        </div>
      </section>

      {/* 6. Investors Section */}
      <section className="investors">
        <h3>Meet Investors</h3>
        <p className="section-text">Join a network of angels and VCs eager to back Bharat's founders.</p>
        <div className="investor-placeholder">
           <p>Top VC Firms & Angel Networks incoming...</p>
        </div>
      </section>

      {/* 7. Featured Startups */}
      <section className="featured">
        <h3>Featured Startups</h3>
        <div className="grid">
          <div className="card featured-card">
            <h4>AgriFlow</h4>
            <p className="tag">Agri-Tech</p>
            <p>Smart irrigation for small-scale farmers in Tier-2 India.</p>
          </div>
          <div className="card featured-card">
            <h4>PureThreads</h4>
            <p className="tag">D2C Fashion</p>
            <p>Sustainable hand-woven apparel from local artisans.</p>
          </div>
        </div>
      </section>

      {/* 8. Final Call to Action */}
      <section className="final-cta">
        <h2>Ready to Pitch Your Startup?</h2>
        <div className="hero-btns">
           <button className="apply-btn">Apply Now</button>
           <button className="apply-btn secondary-btn">Partner With Us</button>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">KARO<span>PITCH</span></div>
          <p>© 2026 KaroStartup. Empowering Bharat's Ecosystem.</p>
          <div className="social-links">
            <a href="https://www.linkedin.com/company/karo-startup/" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
            <a href="https://www.youtube.com/@karostartup/videos" target="_blank" rel="noreferrer"><Youtube size={20} /></a>
            <a href="https://www.instagram.com/karopitch/" target="_blank" rel="noreferrer"><Instagram size={20} /></a>
          </div>
          <p className="made-by">
            Made by <a href="https://www.linkedin.com/in/lahama-ghosh-dastidar-4b22b21b6/" target="_blank" rel="noreferrer">
              Lahama with love ❤️
            </a>
          </p>
        </div>
      </footer>

      <button onClick={scrollToTop} className="scroll-btn"><ArrowUp size={24} /></button>
    </div> 
  )
}

export default App