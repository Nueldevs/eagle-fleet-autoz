import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Fuel } from 'lucide-react';

export default function Carousel({ cars, triggerModal }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);
  const featured = cars.filter(c => c.featured && c.status === 'Available');

  // Automatically cycle through items
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setActiveIndex(prev => (prev === featured.length - 1 ? 0 : prev + 1));
    }, 6000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    if (featured.length > 0) {
      startTimer();
    }
    return stopTimer;
  }, [featured.length]);

  if (featured.length === 0) return null;

  const handlePrev = () => {
    stopTimer();
    setActiveIndex(prev => (prev === 0 ? featured.length - 1 : prev - 1));
    startTimer();
  };

  const handleNext = () => {
    stopTimer();
    setActiveIndex(prev => (prev === featured.length - 1 ? 0 : prev + 1));
    startTimer();
  };

  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="carousel-container glass-card">
      <div className="carousel-slides">
        {featured.map((car, idx) => (
          <div key={car.id} className={`carousel-slide ${idx === activeIndex ? 'active' : ''}`}>
            <div className="slide-image-wrapper">
              <img src={car.images[0]} alt={car.name} />
              <div className="slide-overlay" />
            </div>
            
            <div className="slide-content">
              <span className="slide-tag">Featured Inventory</span>
              <h2>{car.name}</h2>
              <p className="slide-desc">{car.description.substring(0, 120)}...</p>

              <div className="slide-specs">
                <div className="spec-bubble">
                  <Calendar size={14} className="icon-gold" />
                  <span>{car.year}</span>
                </div>
                <div className="spec-bubble">
                  <Fuel size={14} className="icon-gold" />
                  <span>{car.fuelType}</span>
                </div>
                <div className="spec-bubble">
                  <span className="price-tag">{formatNaira(car.price)}</span>
                </div>
              </div>

              <div className="slide-actions">
                <Link to={`/car/${car.id}`} className="btn btn-secondary btn-small">View Details</Link>
                <button className="btn btn-primary btn-small" onClick={() => triggerModal('finance', car)}>
                  Financing Options
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Control Chevrons */}
      {featured.length > 1 && (
        <>
          <button className="nav-btn prev-btn" onClick={handlePrev}><ChevronLeft size={24} /></button>
          <button className="nav-btn next-btn" onClick={handleNext}><ChevronRight size={24} /></button>
          
          <div className="carousel-indicators">
            {featured.map((_, idx) => (
              <button 
                key={idx} 
                className={`indicator-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => { stopTimer(); setActiveIndex(idx); startTimer(); }}
              />
            ))}
          </div>
        </>
      )}

      <style>{`
        .carousel-container {
          position: relative;
          height: 480px;
          overflow: hidden;
          background: #000;
          border-radius: var(--border-radius-lg);
          border: 1px solid var(--border-color);
        }
        @media (max-width: 768px) {
          .carousel-container {
            height: 380px;
          }
        }

        .carousel-slides {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .carousel-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--transition-slow);
          display: flex;
          align-items: flex-end;
          padding: 60px;
        }
        @media (max-width: 768px) {
          .carousel-slide {
            padding: 30px;
          }
        }

        .carousel-slide.active {
          opacity: 1;
          pointer-events: all;
          z-index: 1;
        }

        .slide-image-wrapper {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .slide-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .slide-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10, 10, 12, 0.95) 20%, rgba(10, 10, 12, 0.4) 70%, transparent);
        }

        .slide-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
          color: #ffffff;
          animation: slideUp 0.6s ease-out forwards;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .slide-tag {
          color: var(--accent-gold);
          text-transform: uppercase;
          font-weight: 700;
          font-size: 0.75rem;
          letter-spacing: 2px;
          display: block;
          margin-bottom: 8px;
        }

        .slide-content h2 {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 12px;
          line-height: 1.2;
          letter-spacing: -0.5px;
        }
        @media (max-width: 768px) {
          .slide-content h2 {
            font-size: 1.8rem;
          }
        }

        .slide-desc {
          color: #d1d5db;
          font-size: 0.95rem;
          margin-bottom: 24px;
          line-height: 1.6;
        }
        @media (max-width: 768px) {
          .slide-desc {
            display: none;
          }
        }

        .slide-specs {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          align-items: center;
        }

        .spec-bubble {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-full);
          font-size: 0.85rem;
          font-weight: 500;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .price-tag {
          color: var(--accent-gold);
          font-weight: 700;
        }

        .slide-actions {
          display: flex;
          gap: 12px;
        }

        /* Nav Chevrons */
        .nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border-radius: var(--border-radius-full);
          background: rgba(10, 10, 12, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 3;
          transition: all var(--transition-fast);
          opacity: 0;
        }
        .carousel-container:hover .nav-btn {
          opacity: 1;
        }
        .nav-btn:hover {
          background: var(--accent-gold);
          color: #0c0c0e;
          border-color: var(--accent-gold);
        }
        .prev-btn { left: 24px; }
        .next-btn { right: 24px; }

        .carousel-indicators {
          position: absolute;
          bottom: 24px;
          right: 40px;
          display: flex;
          gap: 8px;
          z-index: 3;
        }
        @media (max-width: 768px) {
          .carousel-indicators {
            left: 50%;
            transform: translateX(-50%);
            right: auto;
          }
        }

        .indicator-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--border-radius-full);
          background: rgba(255, 255, 255, 0.3);
          transition: all var(--transition-fast);
        }
        .indicator-dot.active {
          background: var(--accent-gold);
          width: 24px;
        }
      `}</style>
    </div>
  );
}