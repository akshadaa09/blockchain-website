import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  useEffect(() => {
    // Navbar scroll effect
    const handleScroll = () => {
      const navbar = document.getElementById('navbar');
      if (window.pageYOffset > 100) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const galleryImages = [
    'Workshop Session',
    'Team Building',
    'Hackathon Winners',
    'Guest Speaker',
    'Community Meetup',
    'Demo Day'
  ];

  const openLightbox = (index) => {
    setLightboxImage(galleryImages[index]);
    setLightboxOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    alert(`Thank you, ${name}! We've received your application and will get back to you soon at ${email}.`);
    e.target.reset();
  };

  return (
    <div className="App">
      {/* Animated Background */}
      <div className="animated-bg"></div>

      {/* Navigation */}
      <nav className="navbar glass" id="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-text">Acropolis Blockchain<span className="accent">Club</span></span>
          </div>
          <div className="nav-links">
            <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
            <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
            <a href="#team" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('team'); }}>Team</a>
            <a href="#events" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('events'); }}>Events</a>
            <a href="#gallery" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}>Gallery</a>
            <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
          </div>
          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <a href="#home" className="mobile-link" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
        <a href="#about" className="mobile-link" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
        <a href="#team" className="mobile-link" onClick={(e) => { e.preventDefault(); scrollToSection('team'); }}>Team</a>
        <a href="#events" className="mobile-link" onClick={(e) => { e.preventDefault(); scrollToSection('events'); }}>Events</a>
        <a href="#gallery" className="mobile-link" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}>Gallery</a>
        <a href="#contact" className="mobile-link" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
      </div>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="floating-elements">
          <div className="float-element"></div>
          <div className="float-element"></div>
          <div className="float-element"></div>
          <div className="float-element"></div>
        </div>
        <div className="hero-content fade-up">
          <h1 className="hero-title">Welcome to the Future of <span className="gradient-text">Blockchain</span></h1>
          <p className="hero-subtitle">Empowering students to explore, learn, and innovate in Web3, Smart Contracts, and Decentralized Technologies</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>Join the Club</button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('events')}>Explore Events</button>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title fade-up">About <span className="gradient-text">Us</span></h2>
          <div className="about-grid">
            <div className="about-card glass fade-up">
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3>Our Mission</h3>
              <p>To create a vibrant community of blockchain enthusiasts, fostering innovation and collaboration in decentralized technologies. We aim to bridge the gap between theory and practice, empowering students to become future blockchain leaders.</p>
            </div>
            <div className="about-card glass fade-up" style={{animationDelay: '0.1s'}}>
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <h3>Our Vision</h3>
              <p>To become the leading blockchain community on campus, driving adoption of Web3 technologies and creating opportunities for students to shape the decentralized future through education, innovation, and real-world projects.</p>
            </div>
            <div className="about-card glass fade-up" style={{animationDelay: '0.2s'}}>
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2"/>
                  <path d="M8 21h8"/>
                  <path d="M12 17v4"/>
                </svg>
              </div>
              <h3>Technologies</h3>
              <div className="tech-tags">
                <span className="tech-tag">Blockchain</span>
                <span className="tech-tag">Web3</span>
                <span className="tech-tag">Smart Contracts</span>
                <span className="tech-tag">DeFi</span>
                <span className="tech-tag">NFTs</span>
                <span className="tech-tag">AI Integration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="team">
        <div className="container">
          <h2 className="section-title fade-up">Our <span className="gradient-text">Team</span></h2>
          <p className="section-subtitle fade-up">Meet the brilliant minds driving innovation</p>
          <div className="team-grid">
            {[
              { name: 'John Doe', role: 'President & Founder', initials: 'JD', bio: 'Blockchain enthusiast with 3+ years in smart contract development and DeFi protocols.' },
              { name: 'Alice Smith', role: 'Vice President', initials: 'AS', bio: 'Web3 developer passionate about decentralized applications and NFT ecosystems.' },
              { name: 'Mike Brown', role: 'Technical Lead', initials: 'MB', bio: 'Full-stack developer specializing in Ethereum, Solidity, and blockchain architecture.' },
              { name: 'Sarah Davis', role: 'Events Manager', initials: 'SD', bio: 'Organizing workshops, hackathons, and networking events to grow our community.' },
              { name: 'Robert Johnson', role: 'Research Head', initials: 'RJ', bio: 'Exploring cutting-edge blockchain research, consensus algorithms, and scalability.' },
              { name: 'Emma Wilson', role: 'Marketing Director', initials: 'EW', bio: 'Building our brand presence and connecting with blockchain communities worldwide.' }
            ].map((member, index) => (
              <div key={index} className="team-card glass fade-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="team-image">
                  <div className="placeholder-avatar">{member.initials}</div>
                </div>
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p className="bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events">
        <div className="container">
          <h2 className="section-title fade-up">Events & <span className="gradient-text">Workshops</span></h2>
          <div className="events-timeline">
            <div className="event-card glass fade-up upcoming">
              <div className="event-badge">Upcoming</div>
              <div className="event-date">March 15, 2025</div>
              <h3>Web3 Development Bootcamp</h3>
              <p>5-day intensive bootcamp covering smart contracts, dApps, and DeFi protocols. Hands-on projects with industry mentors.</p>
              <div className="event-tags">
                <span className="tag">Workshop</span>
                <span className="tag">Beginner Friendly</span>
              </div>
            </div>
            <div className="event-card glass fade-up upcoming" style={{animationDelay: '0.1s'}}>
              <div className="event-badge">Upcoming</div>
              <div className="event-date">April 2, 2025</div>
              <h3>Blockchain Hackathon 2025</h3>
              <p>48-hour hackathon with $10,000 in prizes. Build innovative blockchain solutions and network with investors.</p>
              <div className="event-tags">
                <span className="tag">Hackathon</span>
                <span className="tag">Prizes</span>
              </div>
            </div>
            <div className="event-card glass fade-up" style={{animationDelay: '0.2s'}}>
              <div className="event-date">February 20, 2025</div>
              <h3>NFT & Digital Art Workshop</h3>
              <p>Explored NFT creation, minting, and marketplace strategies. Over 100 students participated.</p>
              <div className="event-tags">
                <span className="tag">Workshop</span>
                <span className="tag">Completed</span>
              </div>
            </div>
            <div className="event-card glass fade-up" style={{animationDelay: '0.3s'}}>
              <div className="event-date">January 10, 2025</div>
              <h3>Introduction to Smart Contracts</h3>
              <p>Beginner-friendly session on Solidity programming and Ethereum development fundamentals.</p>
              <div className="event-tags">
                <span className="tag">Seminar</span>
                <span className="tag">Completed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery">
        <div className="container">
          <h2 className="section-title fade-up">Event <span className="gradient-text">Gallery</span></h2>
          <div className="gallery-grid">
            {galleryImages.map((caption, index) => (
              <div key={index} className="gallery-item glass fade-up" style={{animationDelay: `${index * 0.1}s`}} onClick={() => openLightbox(index)}>
                <div className="gallery-placeholder">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <path d="M21 15l-5-5L5 21"/>
                  </svg>
                  <p>{caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title fade-up">Join <span className="gradient-text">Us</span></h2>
          <p className="section-subtitle fade-up">Ready to dive into blockchain? Get in touch!</p>
          <div className="contact-content">
            <form className="contact-form glass fade-up" onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" name="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" name="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Tell us about yourself and why you want to join" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">Submit Application</button>
            </form>
            <div className="contact-info fade-up" style={{animationDelay: '0.2s'}}>
              <div className="info-card glass">
                <h3>Connect With Us</h3>
                <div className="social-links">
                  <a href="#" className="social-link" aria-label="Twitter">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-link" aria-label="Discord">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0 a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-link" aria-label="GitHub">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-link" aria-label="LinkedIn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
                <div className="contact-details">
                  <p><strong>Email:</strong> info@blockchainclub.edu</p>
                  <p><strong>Location:</strong> Campus Innovation Center</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Blockchain Club. All rights reserved.</p>
          <p>Building the decentralized future, one block at a time.</p>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="lightbox active" onClick={() => setLightboxOpen(false)}>
          <div className="lightbox-content glass">
            <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>&times;</button>
            <div className="lightbox-placeholder">
              <svg width="128" height="128" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="M21 15l-5-5L5 21"/>
              </svg>
              <p>{lightboxImage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
