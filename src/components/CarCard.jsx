import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, BarChart2, Calendar, Gauge, Fuel } from 'lucide-react';

export default function CarCard({ car, isWishlisted, onWishlistToggle, onCompareToggle, isCompared, triggerModal }) {
  // Format Price in Nigerian Naira
  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const isSold = car.status === 'Sold';

  return (
    <div className={`glass-card car-card ${isSold ? 'sold-out' : ''}`}>
      <div className="card-image-wrapper">
        <img src={car.images[0]} alt={car.name} className="card-image" loading="lazy" />
        
        {/* Availability Badge */}
        <div className="badge-container">
          <span className={`badge ${isSold ? 'badge-danger' : 'badge-gold'}`}>
            {car.condition}
          </span>
          {isSold && <span className="badge badge-danger sold-badge">Sold</span>}
        </div>

        {/* Floating Quick Action Buttons */}
        {!isSold && (
          <div className="quick-actions">
            <button 
              className={`action-bubble ${isWishlisted ? 'active-wishlist' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onWishlistToggle(car.id);
              }}
              title={isWishlisted ? "Remove from Saved" : "Save Vehicle"}
            >
              <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            <button 
              className={`action-bubble ${isCompared ? 'active-compare' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onCompareToggle(car);
              }}
              title={isCompared ? "Remove from Compare" : "Compare Specs"}
            >
              <BarChart2 size={18} />
            </button>
          </div>
        )}
      </div>

      <div className="card-content">
        <span className="car-category-badge">{car.bodyType}</span>
        <h3 className="car-name">{car.name}</h3>
        
        <div className="car-specs-grid">
          <div className="spec-item">
            <Calendar size={15} className="icon-gold" />
            <span>{car.year}</span>
          </div>
          <div className="spec-item">
            <Gauge size={15} className="icon-gold" />
            <span>{car.mileage.toLocaleString()} km</span>
          </div>
          <div className="spec-item">
            <Fuel size={15} className="icon-gold" />
            <span>{car.fuelType}</span>
          </div>
        </div>

        <div className="card-footer">
          <div className="price-tag">
            <span className="price-label">Price</span>
            <span className="price-value">{formatNaira(car.price)}</span>
          </div>

          {isSold ? (
            <button className="btn btn-outline btn-small" disabled>Out of Stock</button>
          ) : (
            <div className="action-buttons">
              <Link to={`/car/${car.id}`} className="btn btn-secondary btn-small">Details</Link>
              <button 
                className="btn btn-primary btn-small"
                onClick={() => triggerModal('inspect', car)}
              >
                Inspect
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .car-card {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .sold-out {
          opacity: 0.85;
        }

        .card-image-wrapper {
          position: relative;
          height: 220px;
          overflow: hidden;
          background: #000;
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
        .car-card:hover .card-image {
          transform: scale(1.08);
        }

        .badge-container {
          position: absolute;
          top: 16px;
          left: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          z-index: 2;
        }

        .sold-badge {
          box-shadow: 0 4px 10px rgba(239, 68, 68, 0.4);
        }

        .quick-actions {
          position: absolute;
          top: 16px;
          right: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transform: translateX(60px);
          opacity: 0;
          transition: all var(--transition-normal);
          z-index: 2;
        }
        .car-card:hover .quick-actions {
          transform: translateX(0);
          opacity: 1;
        }

        .action-bubble {
          width: 36px;
          height: 36px;
          border-radius: var(--border-radius-full);
          background: rgba(10, 10, 12, 0.75);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }
        .action-bubble:hover {
          transform: scale(1.1);
          border-color: var(--accent-gold);
          color: var(--accent-gold);
        }

        .active-wishlist {
          color: #ef4444 !important;
          border-color: rgba(239, 68, 68, 0.4) !important;
          background: rgba(239, 68, 68, 0.1) !important;
        }
        .active-compare {
          color: var(--accent-gold) !important;
          border-color: var(--accent-gold-border) !important;
          background: var(--accent-gold-light) !important;
        }

        .card-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .car-category-badge {
          color: var(--accent-gold);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .car-name {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 16px;
          line-height: 1.3;
        }

        .car-specs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 16px;
        }

        .spec-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .card-footer {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .price-tag {
          display: flex;
          flex-direction: column;
        }
        .price-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.5px;
        }
        .price-value {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.15rem;
          color: var(--text-primary);
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        @media (max-width: 480px) {
          .quick-actions {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}