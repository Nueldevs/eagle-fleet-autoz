import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, BarChart2, Sun, Moon, Sparkles, ShieldCheck } from 'lucide-react';

export default function Header({ wishlistCount, compareCount, theme, toggleTheme, triggerContactModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const activeClass = (path) => {
    return location.pathname === path ? 'active-link' : '';
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="main-header">
        <div className="container header-container">
          <Link to="/" className="logo-section" onClick={closeMenu}>
            <img src="/logo.jpg" alt="Eagle Fleet Logo" className="logo-badge" />
            <span className="logo-text">EAGLE FLEET <span>AUTOZ</span></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            <Link to="/" className={activeClass('/')}>Home</Link>
            <Link to="/inventory" className={activeClass('/inventory')}>Showroom</Link>
            <Link to="/services" className={activeClass('/services')}>Services</Link>
            <Link to="/recommend" className={`ai-nav-link ${activeClass('/recommend')}`}>
              <Sparkles className="icon-gold" size={16} /> AI Recommend
            </Link>
          </nav>

          <div className="header-actions">
            {/* Theme Toggle */}
            <button className="icon-btn theme-toggle" onClick={toggleTheme} title="Toggle Theme">
              {theme === 'dark' ? <Sun size={20} className="icon-gold" /> : <Moon size={20} className="icon-gold" />}
            </button>

            {/* Wishlist Link */}
            <Link to="/inventory?wishlist=true" className="icon-btn badge-btn" title="Saved Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && <span className="action-badge bg-gold">{wishlistCount}</span>}
            </Link>

            {/* Compare Counter */}
            <button 
              className="icon-btn badge-btn" 
              onClick={() => {
                const el = document.getElementById('compare-drawer-trigger');
                if (el) el.click();
              }}
              title="Compare Vehicles"
            >
              <BarChart2 size={20} />
              {compareCount > 0 && <span className="action-badge bg-gold">{compareCount}</span>}
            </button>

            <Link to="/admin" className="btn btn-secondary btn-small admin-btn">
              <ShieldCheck size={16} /> Staff Portal
            </Link>

            <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay Drawer */}
      <div className={`mobile-sidebar-backdrop ${isOpen ? 'show' : ''}`} onClick={closeMenu} />
      <div className={`mobile-sidebar ${isOpen ? 'show' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="logo-section" onClick={closeMenu}>
            <img src="/logo.jpg" alt="Eagle Fleet Logo" className="logo-badge" />
            <span className="logo-text">EAGLE FLEET</span>
          </Link>
          <button className="close-btn" onClick={closeMenu}><X size={24} /></button>
        </div>

        <nav className="sidebar-nav">
          <Link to="/" className={activeClass('/')} onClick={closeMenu}>Home</Link>
          <Link to="/inventory" className={activeClass('/inventory')} onClick={closeMenu}>Showroom</Link>
          <Link to="/services" className={activeClass('/services')} onClick={closeMenu}>Services</Link>
          <Link to="/recommend" className={`ai-nav-link ${activeClass('/recommend')}`} onClick={closeMenu}>
            <Sparkles className="icon-gold" size={16} /> AI Recommendation Wizard
          </Link>
          <div className="sidebar-separator" />
          <Link to="/admin" className="sidebar-admin-link" onClick={closeMenu}>
            <ShieldCheck size={18} /> Staff Control Portal
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => { triggerContactModal('general'); closeMenu(); }}>
            Book Inspection
          </button>
        </div>
      </div>

      <style>{`
        .main-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--bg-overlay);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          height: 80px;
          display: flex;
          align-items: center;
          transition: all var(--transition-normal);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .logo-badge {
          width: 38px;
          height: 38px;
          border-radius: var(--border-radius-md);
          object-fit: cover;
          border: 1px solid var(--accent-gold-border);
          box-shadow: 0 0 15px rgba(197, 168, 128, 0.2);
        }

        .logo-text {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: 0.5px;
          color: var(--text-primary);
        }
        .logo-text span {
          color: var(--accent-gold);
          font-weight: 400;
        }

        .desktop-nav {
          display: flex;
          gap: 32px;
          font-weight: 500;
        }

        .desktop-nav a {
          position: relative;
          padding: 8px 0;
          color: var(--text-secondary);
        }
        .desktop-nav a:hover,
        .desktop-nav a.active-link {
          color: var(--text-primary);
        }
        
        .desktop-nav a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-gold);
          transition: width var(--transition-fast);
        }
        .desktop-nav a:hover::after,
        .desktop-nav a.active-link::after {
          width: 100%;
        }

        .ai-nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .icon-gold {
          color: var(--accent-gold);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .icon-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--border-radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .icon-btn:hover {
          background: var(--accent-gold-light);
          border-color: var(--accent-gold-border);
          color: var(--accent-gold);
        }

        .badge-btn {
          position: relative;
        }

        .action-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          font-size: 0.65rem;
          font-weight: 700;
          min-width: 18px;
          height: 18px;
          border-radius: var(--border-radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid var(--bg-primary);
        }
        .bg-gold {
          background: var(--accent-gold);
          color: #0a0a0c;
        }
        .light-theme .bg-gold {
          color: #ffffff;
        }

        .admin-btn {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .mobile-toggle {
          display: none;
          color: var(--text-primary);
        }

        /* Mobile Sidebar */
        .mobile-sidebar-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          z-index: 1000;
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--transition-normal);
        }
        .mobile-sidebar-backdrop.show {
          opacity: 1;
          pointer-events: all;
        }

        .mobile-sidebar {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 300px;
          background: var(--bg-secondary);
          border-left: 1px solid var(--border-color);
          z-index: 1001;
          padding: 30px 24px;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform var(--transition-normal);
        }
        .mobile-sidebar.show {
          transform: translateX(0);
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 40px;
        }
        .close-btn {
          color: var(--text-secondary);
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 20px;
          flex-grow: 1;
        }
        .sidebar-nav a {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.2rem;
          color: var(--text-secondary);
        }
        .sidebar-nav a:hover,
        .sidebar-nav a.active-link {
          color: var(--accent-gold);
        }

        .sidebar-separator {
          height: 1px;
          background: var(--border-color);
          margin: 10px 0;
        }

        .sidebar-admin-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.05rem !important;
        }

        @media (max-width: 1024px) {
          .desktop-nav, .admin-btn {
            display: none;
          }
          .mobile-toggle {
            display: flex;
          }
        }
      `}</style>
    </>
  );
}