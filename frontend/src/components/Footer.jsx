import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3 className="footer-title">Data AI Activator</h3>
            <p className="footer-description">
              Transforming businesses through innovative data and AI solutions.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <nav className="footer-nav">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/about" className="footer-link">About Us</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </nav>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Services</h4>
            <nav className="footer-nav">
              <span className="footer-link">Data Analytics</span>
              <span className="footer-link">AI Automation</span>
              <span className="footer-link">Data Engineering</span>
              <span className="footer-link">Cloud Data Platforms</span>
            </nav>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <a href="mailto:aaptbhatt001@gmail.com">aaptbhatt001@gmail.com</a>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <a href="tel:+31649726198">+31 649 726 198</a>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>Rotterdam, Netherlands</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Data AI Activator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;