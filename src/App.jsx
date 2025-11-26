import { useState } from 'react';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <div className="page-content fade-in">
            <h1>Welcome to Home</h1>
            <p>Experience the seamless transition of a single-page application. We build digital products that matter.</p>
            <button className="cta-button" onClick={() => setActivePage('contact')}>Get in Touch</button>
          </div>
        );
      case 'about':
        return (
          <div className="page-content fade-in">
            <h1>About Us</h1>
            <p>We are a creative agency dedicated to crafting beautiful and functional web experiences. Our mission is to innovate and inspire.</p>
            <div className="stats">
              <div className="stat-item">
                <h3>10+</h3>
                <span>Years Experience</span>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <span>Projects Delivered</span>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="page-content fade-in">
            <h1>Contact Us</h1>
            <p>Have a project in mind? Let's talk.</p>
            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="4" required></textarea>
              </div>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo" onClick={() => setActivePage('home')}>Aura<span>SPA</span></div>
        <div className="nav-links">
          <button 
            className={`nav-link ${activePage === 'home' ? 'active' : ''}`} 
            onClick={() => setActivePage('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${activePage === 'about' ? 'active' : ''}`} 
            onClick={() => setActivePage('about')}
          >
            About
          </button>
          <button 
            className={`nav-link ${activePage === 'contact' ? 'active' : ''}`} 
            onClick={() => setActivePage('contact')}
          >
            Contact
          </button>
        </div>
      </nav>
      <main className="main-content">
        <div className="content-card">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
