import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Shield, DollarSign, Calendar, Gauge, Fuel, CheckCircle, Info } from 'lucide-react';

export default function CarDetails({ cars, wishlist, onWishlistToggle, onCompareToggle, triggerModal }) {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [activeImg, setActiveImg] = useState('');

  // Financing Calculator States
  const [downPercent, setDownPercent] = useState(20);
  const [tenure, setTenure] = useState(36); // months
  const [interestRate, setInterestRate] = useState(12); // 12% per annum

  useEffect(() => {
    const found = cars.find(c => c.id === Number(id));
    if (found) {
      setCar(found);
      setActiveImg(found.images[0]);
    }
  }, [id, cars]);

  if (!car) {
    return (
      <div className="container section text-center" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
        <Info size={40} className="icon-gold animate-pulse-glow" />
        <h3>Loading Vehicle Specifications...</h3>
        <p>Could not load specification list, check inventory database or return to showroom.</p>
        <Link to="/inventory" className="btn btn-primary btn-small mt-16">Return to Showroom</Link>
      </div>
    );
  }

  // Format currency
  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Financing Calculator Logic
  const downPaymentAmount = car.price * (downPercent / 100);
  const loanPrincipal = car.price - downPaymentAmount;
  const monthlyRate = (interestRate / 12) / 100;
  
  let monthlyPayment = 0;
  if (loanPrincipal > 0 && monthlyRate > 0) {
    monthlyPayment = (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
  } else if (loanPrincipal > 0) {
    monthlyPayment = loanPrincipal / tenure;
  }

  // Pre-formatted WhatsApp Message
  const waNumber = "2348105012367"; // Showroom business number
  const waMessage = `Hello Eagle Fleet Autoz, I am highly interested in inspecting the ${car.year} ${car.name} priced at ${formatNaira(car.price)} in your Garki Area 11 showroom. Please let me know when it will be convenient for a tour.`;
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="details-page section">
      <div className="container">
        {/* Back Button */}
        <Link to="/inventory" className="back-link mb-24">
          <ArrowLeft size={16} /> Back to Showroom Inventory
        </Link>

        <div className="details-grid">
          {/* Left Column: Image Gallery */}
          <div className="gallery-column">
            <div className="main-image-box glass-card">
              <img src={activeImg} alt={car.name} />
              <div className="img-badge">{car.condition}</div>
            </div>
            
            <div className="thumbnail-list">
              {car.images.map((img, idx) => (
                <button 
                  key={idx} 
                  className={`thumbnail-btn glass-card ${activeImg === img ? 'active' : ''}`}
                  onClick={() => setActiveImg(img)}
                >
                  <img src={img} alt={`spec thumbnail ${idx}`} />
                </button>
              ))}
            </div>

            {/* Quality Guarantees */}
            <div className="guarantees-grid glass-card">
              <div className="guarantee-item">
                <CheckCircle size={20} className="icon-success" />
                <div>
                  <h5>Abuja Custom Duty Fully Paid</h5>
                  <p>Guaranteed clean legal papers, complete duty clearance records.</p>
                </div>
              </div>
              <div className="guarantee-item">
                <CheckCircle size={20} className="icon-success" />
                <div>
                  <h5>Verified Odometer Mileage</h5>
                  <p>100% genuine mileage. No rollback tampering, fully certified imports.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Spec Details */}
          <div className="specifications-column">
            <div className="details-header-card glass-card">
              <span className="car-tag">{car.bodyType}</span>
              <h2>{car.name}</h2>
              <div className="price-row">
                <div className="price-tag">
                  <span className="price-lbl">Showroom Price</span>
                  <span className="price-val">{formatNaira(car.price)}</span>
                </div>
                <div className="action-row">
                  <button 
                    className="btn btn-outline btn-small"
                    onClick={() => onWishlistToggle(car.id)}
                  >
                    {wishlist.includes(car.id) ? 'Saved' : 'Save To Wishlist'}
                  </button>
                </div>
              </div>
            </div>

            {/* Main Spec Grid */}
            <div className="technical-specs-box glass-card">
              <h3>Technical Specifications</h3>
              <div className="specs-table-grid">
                <div className="spec-table-row">
                  <span>Year</span>
                  <strong>{car.year}</strong>
                </div>
                <div className="spec-table-row">
                  <span>Mileage</span>
                  <strong>{car.mileage.toLocaleString()} km</strong>
                </div>
                <div className="spec-table-row">
                  <span>Engine Block</span>
                  <strong>{car.engine}</strong>
                </div>
                <div className="spec-table-row">
                  <span>Drivetrain</span>
                  <strong>{car.drivetrain}</strong>
                </div>
                <div className="spec-table-row">
                  <span>Transmission</span>
                  <strong>{car.transmission}</strong>
                </div>
                <div className="spec-table-row">
                  <span>Fuel Type</span>
                  <strong>{car.fuelType}</strong>
                </div>
                <div className="spec-table-row">
                  <span>Exterior Color</span>
                  <strong>{car.color}</strong>
                </div>
              </div>
            </div>

            {/* Description Card */}
            <div className="description-card glass-card">
              <h3>Overview</h3>
              <p>{car.description}</p>
            </div>

            {/* Interactive Down payment Loan Calculator */}
            {car.status === 'Available' && (
              <div className="financing-calculator-box glass-card">
                <h3><DollarSign size={20} className="icon-gold" /> Auto Financing Loan Calculator</h3>
                <p className="calculator-sub">Slide percentages to calculate real-time estimated monthly Naira payments.</p>
                
                <div className="calculator-sliders">
                  <div className="slider-item">
                    <div className="slider-labels">
                      <span>Down Payment ({downPercent}%)</span>
                      <strong>{formatNaira(downPaymentAmount)}</strong>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="80" 
                      step="5"
                      value={downPercent}
                      onChange={(e) => setDownPercent(Number(e.target.value))}
                    />
                  </div>

                  <div className="slider-item">
                    <div className="slider-labels">
                      <span>Loan Tenure (Months)</span>
                      <strong>{tenure} Months ({Math.round(tenure/12)} Yrs)</strong>
                    </div>
                    <input 
                      type="range" 
                      min="12" 
                      max="60" 
                      step="12"
                      value={tenure}
                      onChange={(e) => setTenure(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="calculator-results">
                  <div className="result-pill">
                    <span>Financed Principal</span>
                    <h4>{formatNaira(loanPrincipal)}</h4>
                  </div>
                  <div className="result-pill highlight-gold">
                    <span>Est. Monthly Payment</span>
                    <h3>{formatNaira(monthlyPayment)} /mo</h3>
                  </div>
                </div>

                <div className="calculator-buttons">
                  <button className="btn btn-secondary" onClick={() => triggerModal('finance', car)}>
                    Apply for Financing
                  </button>
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <MessageSquare size={16} /> Inspect via WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .back-link:hover {
          color: var(--accent-gold);
        }

        .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: flex-start;
        }
        @media (max-width: 900px) {
          .details-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }

        .main-image-box {
          position: relative;
          height: 380px;
          background: #000;
          margin-bottom: 16px;
        }
        .main-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .img-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          background: var(--accent-gold);
          color: #0c0c0e;
          padding: 6px 14px;
          border-radius: var(--border-radius-full);
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }
        .light-theme .img-badge {
          color: #ffffff;
        }

        .thumbnail-list {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }
        .thumbnail-btn {
          width: 80px;
          height: 60px;
          padding: 0;
          overflow: hidden;
          opacity: 0.6;
        }
        .thumbnail-btn.active {
          opacity: 1;
          border-color: var(--accent-gold);
        }
        .thumbnail-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .guarantees-grid {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          background: var(--bg-secondary);
        }
        .guarantee-item {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }
        .guarantee-item h5 {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 2px;
        }
        .guarantee-item p {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .icon-success {
          color: var(--success);
          flex-shrink: 0;
        }

        /* Right column details */
        .details-header-card {
          padding: 30px;
          background: var(--bg-secondary);
          margin-bottom: 24px;
        }
        .details-header-card h2 {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 800;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }
        
        .price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .price-lbl {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--text-muted);
          display: block;
        }
        .price-val {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 800;
          color: var(--accent-gold);
        }

        .technical-specs-box {
          padding: 24px;
          background: var(--bg-secondary);
          margin-bottom: 24px;
        }
        .technical-specs-box h3, 
        .description-card h3,
        .financing-calculator-box h3 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 20px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 10px;
          color: var(--text-primary);
        }

        .specs-table-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 480px) {
          .specs-table-grid {
            grid-template-columns: 1fr;
          }
        }
        .spec-table-row {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 8px;
          font-size: 0.9rem;
        }
        .spec-table-row span {
          color: var(--text-muted);
        }

        .description-card {
          padding: 24px;
          background: var(--bg-secondary);
          margin-bottom: 24px;
        }
        .description-card p {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-secondary);
        }

        /* Calculator styling */
        .financing-calculator-box {
          padding: 30px;
          background: var(--bg-secondary);
        }
        .calculator-sub {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .calculator-sliders {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 30px;
        }
        .slider-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .slider-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
        }
        .slider-labels span {
          color: var(--text-secondary);
        }
        .slider-item input {
          width: 100%;
          accent-color: var(--accent-gold);
        }

        .calculator-results {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 30px;
        }
        @media (max-width: 480px) {
          .calculator-results {
            grid-template-columns: 1fr;
          }
        }

        .result-pill {
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-md);
          text-align: center;
        }
        .result-pill span {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--text-muted);
          display: block;
          margin-bottom: 4px;
        }
        .result-pill h4 {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 700;
        }
        .result-pill h3 {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--accent-gold);
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }

        .highlight-gold {
          background: rgba(197, 168, 128, 0.04);
          border-color: var(--accent-gold-border);
        }

        .calculator-buttons {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 480px) {
          .calculator-buttons {
            grid-template-columns: 1fr;
          }
        }
        .calculator-buttons a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .mb-24 { margin-bottom: 24px; }
      `}</style>
    </div>
  );
}