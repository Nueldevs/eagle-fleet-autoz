import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        {/* Brand Section */}
        <div className="footer-section brand-info">
          <div className="footer-logo">
            <img src="/logo.jpg" alt="Eagle Fleet Logo" className="footer-logo-badge" />
            <span className="footer-logo-text">EAGLE FLEET</span>
          </div>
          <p className="footer-desc">
            Abuja's premier certified luxury auto dealership. Providing pristine foreign-used sedans, pickups, and SUVs with comprehensive duty paid paperwork and flexible local financing.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="https://wa.me/2348105012367" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp"><MessageCircle size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section quick-links">
          <h4>Navigate</h4>
          <ul>
            <li><Link to="/">Home Showcase</Link></li>
            <li><Link to="/inventory">Inventory Showroom</Link></li>
            <li><Link to="/services">Dealership Services</Link></li>
            <li><Link to="/recommend">AI Recommendation Quiz</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact-info">
          <h4>Showroom Location</h4>
          <ul className="contact-details">
            <li>
              <MapPin size={20} className="icon-gold" />
              <span>Plot 1042, Garki Area 11, Off Herbert Macaulay Way, Abuja, Nigeria.</span>
            </li>
            <li>
              <Phone size={18} className="icon-gold" />
              <span>+234 810 501 2367</span>
            </li>
            <li>
              <Mail size={18} className="icon-gold" />
              <span>sales@eaglefleetautoz.com</span>
            </li>
            <li>
              <Clock size={18} className="icon-gold" />
              <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-section newsletter-signup">
          <h4>VIP Inventory Alerts</h4>
          <p>Subscribe to receive high-resolution alerts when new Toyota, Mercedes, and Lexus shipments arrive at our Abuja showroom.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-small">Subscribe</button>
          </form>
          {subscribed && <p className="success-msg animate-fade-in">Thank you! You have been added to our VIP catalog list.</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>&copy; {new Date().getFullYear()} Eagle Fleet Autoz Ltd. All Rights Reserved.</p>
          <div className="bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        .main-footer {
          background: #060608;
          border-top: 1px solid var(--border-color);
          padding: 80px 0 0;
          color: var(--text-secondary);
        }
        .light-theme .main-footer {
          background: #f3f4f6;
          border-top-color: var(--border-color);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 0.8fr 1.2fr 1.5fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1.2fr 0.8fr 1fr;
          }
          .newsletter-signup {
            grid-column: span 3;
          }
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .newsletter-signup {
            grid-column: span 1;
          }
        }

        .footer-section h4 {
          font-family: var(--font-heading);
          color: var(--text-primary);
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 24px;
          letter-spacing: 0.5px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .footer-logo-badge {
          width: 32px;
          height: 32px;
          border-radius: var(--border-radius-md);
          object-fit: cover;
          border: 1px solid var(--accent-gold-border);
        }

        .footer-logo-text {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.15rem;
          letter-spacing: 0.5px;
          color: var(--text-primary);
        }

        .footer-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .social-links {
          display: flex;
          gap: 12px;
        }

        .social-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--border-radius-md);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }
        .social-icon:hover {
          background: var(--accent-gold-light);
          border-color: var(--accent-gold);
          color: var(--accent-gold);
          transform: translateY(-3px);
        }

        .quick-links ul {
          list-style: none;
        }
        .quick-links li {
          margin-bottom: 12px;
        }
        .quick-links a {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .quick-links a:hover {
          color: var(--accent-gold);
          padding-left: 4px;
        }

        .contact-details {
          list-style: none;
        }
        .contact-details li {
          display: flex;
          gap: 12px;
          margin-bottom: 16px;
          font-size: 0.95rem;
          align-items: flex-start;
        }
        .contact-details span {
          line-height: 1.4;
        }

        .newsletter-signup p {
          font-size: 0.95rem;
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .newsletter-form input {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 12px 16px;
          border-radius: var(--border-radius-md);
          font-size: 0.95rem;
          transition: border-color var(--transition-fast);
        }
        .newsletter-form input:focus {
          border-color: var(--accent-gold-border);
        }
        .newsletter-form button {
          width: 100%;
        }

        .success-msg {
          color: var(--success);
          font-size: 0.85rem;
          margin-top: 10px;
        }

        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding: 30px 0;
          font-size: 0.875rem;
          margin-top: 60px;
        }

        .bottom-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        @media (max-width: 768px) {
          .bottom-container {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }
        }

        .bottom-links {
          display: flex;
          gap: 24px;
        }
        .bottom-links a:hover {
          color: var(--accent-gold);
        }
      `}</style>
    </footer>
  );
}