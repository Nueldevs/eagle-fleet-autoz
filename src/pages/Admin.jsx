import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, User, AlertCircle } from 'lucide-react';
import AdminPanel from '../components/AdminPanel';

export default function Admin({ cars, syncInventory }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');

  // Pull configurations from Vite environment (.env)
  const expectedUser = import.meta.env.VITE_ADMIN_USERNAME || 'admin';
  const expectedPass = import.meta.env.VITE_ADMIN_PASSWORD || 'admin';

  useEffect(() => {
    // Check if session exists in sessionStorage
    const session = sessionStorage.getItem('admin_session');
    if (session === 'active') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === expectedUser && password === expectedPass) {
      setIsLoggedIn(true);
      setError('');
      sessionStorage.setItem('admin_session', 'active');
    } else {
      setError('Invalid staff credentials. Access Denied.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('admin_session');
    setUsername('');
    setPassword('');
  };

  if (isLoggedIn) {
    return <AdminPanel cars={cars} syncInventory={syncInventory} onLogout={handleLogout} />;
  }

  return (
    <div className="admin-login-page section">
      <div className="container login-container animate-fade-in">
        <div className="login-card glass-card">
          <div className="login-header">
            <div className="logo-badge mb-16"><ShieldCheck size={28} /></div>
            <h2>Staff Portal Gateway</h2>
            <p>Enter administrative credentials to access vehicle catalog CRUD operations and client inquiry logs.</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            {error && (
              <div className="error-box animate-fade-in">
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            <div className="form-group mb-20">
              <label>Username</label>
              <div className="input-wrapper">
                <User size={18} className="input-icon" />
                <input 
                  type="text" 
                  required 
                  placeholder="Enter staff username" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group mb-24">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  required 
                  placeholder="Enter secure password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary login-submit-btn">
              Authenticate Portal
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .login-container {
          max-width: 480px !important;
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          padding: 40px 30px;
          background: var(--bg-secondary);
        }

        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .logo-badge {
          background: var(--accent-gold);
          color: #0c0c0e;
          width: 52px;
          height: 52px;
          border-radius: var(--border-radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          box-shadow: 0 0 20px rgba(197, 168, 128, 0.2);
        }
        .light-theme .logo-badge {
          color: #ffffff;
        }

        .login-header h2 {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        .login-header p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .error-box {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.25);
          border-radius: var(--border-radius-md);
          font-size: 0.85rem;
          color: var(--danger);
          margin-bottom: 20px;
        }

        .input-wrapper {
          position: relative;
        }
        .input-wrapper input {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 12px 16px 12px 42px;
          border-radius: var(--border-radius-md);
          font-size: 0.95rem;
          transition: border-color var(--transition-fast);
        }
        .input-wrapper input:focus {
          border-color: var(--accent-gold-border);
        }

        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .login-submit-btn {
          width: 100%;
        }

        .mb-16 { margin-bottom: 16px; }
        .mb-20 { margin-between: 20px; }
        .mb-24 { margin-bottom: 24px; }
      `}</style>
    </div>
  );
}