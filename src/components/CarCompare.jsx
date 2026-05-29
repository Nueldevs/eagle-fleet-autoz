import React, { useState } from 'react';
import { X, ArrowRightLeft, Check, Minus } from 'lucide-react';

export default function CarCompare({ compareList, onRemove, onClear, isOpen, setIsOpen }) {
  const [showTable, setShowTable] = useState(false);

  // Format Price in Naira
  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const hasTwo = compareList.length === 2;

  return (
    <>
      {/* Floating comparison tray at bottom */}
      <div className={`compare-tray-wrapper ${isOpen ? 'show' : ''}`}>
        <div className="container tray-container">
          <div className="tray-info">
            <ArrowRightLeft className="icon-gold rotate-icon" size={20} />
            <div>
              <h4>Compare Vehicles</h4>
              <p>{compareList.length} of 2 selected</p>
            </div>
          </div>

          <div className="tray-items">
            {compareList.map(car => (
              <div key={car.id} className="tray-item-pill">
                <img src={car.images[0]} alt={car.name} />
                <span>{car.name}</span>
                <button className="pill-remove-btn" onClick={() => onRemove(car.id)}>
                  <X size={14} />
                </button>
              </div>
            ))}
            {!hasTwo && (
              <div className="tray-item-placeholder">
                <p>Select another vehicle to compare</p>
              </div>
            )}
          </div>

          <div className="tray-actions">
            <button className="btn btn-outline btn-small" onClick={onClear}>Clear</button>
            <button 
              id="compare-drawer-trigger"
              className="btn btn-primary btn-small" 
              disabled={!hasTwo}
              onClick={() => setShowTable(true)}
            >
              Compare Now
            </button>
            <button className="tray-close-btn" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-side comparison full overlay table */}
      {showTable && hasTwo && (
        <div className="compare-overlay">
          <div className="compare-modal glass-card animate-fade-in">
            <div className="compare-modal-header">
              <h3><ArrowRightLeft className="icon-gold" size={24} /> Vehicle Specs Comparison</h3>
              <button className="close-overlay-btn" onClick={() => setShowTable(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="compare-table-wrapper">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    {compareList.map(car => (
                      <th key={car.id} className="car-header">
                        <img src={car.images[0]} alt={car.name} className="compare-table-img" />
                        <div className="compare-table-title">{car.name}</div>
                        <div className="compare-table-price">{formatNaira(car.price)}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Condition</strong></td>
                    {compareList.map(car => <td key={car.id}><span className="badge badge-gold">{car.condition}</span></td>)}
                  </tr>
                  <tr>
                    <td><strong>Year</strong></td>
                    {compareList.map(car => <td key={car.id}>{car.year}</td>)}
                  </tr>
                  <tr>
                    <td><strong>Mileage</strong></td>
                    {compareList.map(car => <td key={car.id}>{car.mileage.toLocaleString()} km</td>)}
                  </tr>
                  <tr>
                    <td><strong>Body Type</strong></td>
                    {compareList.map(car => <td key={car.id}>{car.bodyType}</td>)}
                  </tr>
                  <tr>
                    <td><strong>Engine Specs</strong></td>
                    {compareList.map(car => <td key={car.id} className="highlight-cell">{car.engine}</td>)}
                  </tr>
                  <tr>
                    <td><strong>Color</strong></td>
                    {compareList.map(car => <td key={car.id}>{car.color}</td>)}
                  </tr>
                  <tr>
                    <td><strong>Transmission</strong></td>
                    {compareList.map(car => <td key={car.id}>{car.transmission}</td>)}
                  </tr>
                  <tr>
                    <td><strong>Fuel Type</strong></td>
                    {compareList.map(car => <td key={car.id}>{car.fuelType}</td>)}
                  </tr>
                  <tr>
                    <td><strong>Drivetrain</strong></td>
                    {compareList.map(car => <td key={car.id}>{car.drivetrain}</td>)}
                  </tr>
                  <tr>
                    <td><strong>Availability</strong></td>
                    {compareList.map(car => (
                      <td key={car.id}>
                        {car.status === 'Available' ? (
                          <span className="text-success"><Check size={18} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> In Stock</span>
                        ) : (
                          <span className="text-danger"><Minus size={18} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Sold Out</span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .compare-tray-wrapper {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: var(--bg-overlay);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-top: 1px solid var(--accent-gold-border);
          box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.5);
          z-index: 95;
          padding: 16px 0;
          transform: translateY(100%);
          transition: transform var(--transition-normal);
        }
        .compare-tray-wrapper.show {
          transform: translateY(0);
        }

        .tray-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .tray-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .tray-info h4 {
          font-family: var(--font-heading);
          color: var(--text-primary);
          font-size: 1rem;
          margin-bottom: 2px;
        }
        .tray-info p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .rotate-icon {
          animation: spin-icon 6s infinite linear;
        }

        .tray-items {
          display: flex;
          gap: 16px;
          flex-grow: 1;
          justify-content: center;
        }

        .tray-item-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 6px 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-full);
          font-size: 0.85rem;
          max-width: 220px;
        }
        .tray-item-pill img {
          width: 28px;
          height: 28px;
          border-radius: var(--border-radius-full);
          object-fit: cover;
        }
        .tray-item-pill span {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-weight: 500;
        }
        .pill-remove-btn {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .pill-remove-btn:hover {
          color: var(--danger);
        }

        .tray-item-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px dashed var(--border-color);
          border-radius: var(--border-radius-full);
          padding: 6px 20px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .tray-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .tray-close-btn {
          color: var(--text-secondary);
          margin-left: 8px;
        }
        .tray-close-btn:hover {
          color: var(--text-primary);
        }

        /* Full Overlay specs compare */
        .compare-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(10px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .compare-modal {
          width: 100%;
          max-width: 900px;
          background: var(--bg-secondary);
          max-height: 90vh;
          display: flex;
          flex-direction: column;
        }

        .compare-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 30px;
          border-bottom: 1px solid var(--border-color);
        }
        .compare-modal-header h3 {
          font-family: var(--font-heading);
          font-size: 1.4rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .close-overlay-btn {
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }
        .close-overlay-btn:hover {
          color: var(--text-primary);
        }

        .compare-table-wrapper {
          overflow-y: auto;
          padding: 0 30px 30px;
          flex-grow: 1;
        }

        .compare-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        
        .compare-table th, 
        .compare-table td {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.95rem;
        }

        .compare-table th {
          font-family: var(--font-heading);
          font-weight: 700;
        }

        .car-header {
          width: 38%;
          text-align: center;
        }

        .compare-table-img {
          width: 100%;
          height: 120px;
          object-fit: cover;
          border-radius: var(--border-radius-md);
          margin-bottom: 12px;
          border: 1px solid var(--border-color);
        }

        .compare-table-title {
          font-size: 1.1rem;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .compare-table-price {
          color: var(--accent-gold);
          font-weight: 800;
          font-size: 1.15rem;
        }

        .compare-table tr:hover td {
          background: rgba(255, 255, 255, 0.01);
        }

        .highlight-cell {
          color: var(--text-primary);
          font-weight: 500;
        }

        .text-success {
          color: var(--success);
          font-weight: 600;
        }
        .text-danger {
          color: var(--danger);
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .tray-container {
            flex-direction: column;
            gap: 12px;
            align-items: stretch;
            text-align: center;
          }
          .tray-info {
            justify-content: center;
          }
          .tray-items {
            flex-direction: column;
            align-items: center;
          }
          .tray-actions {
            justify-content: center;
          }
          .compare-overlay {
            padding: 12px;
          }
          .compare-table th, .compare-table td {
            padding: 10px 12px;
            font-size: 0.8rem;
          }
          .compare-table-img {
            height: 70px;
          }
          .compare-table-title {
            font-size: 0.85rem;
          }
          .compare-table-price {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </>
  );
}