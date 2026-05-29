import React, { useState } from 'react';
import { X, Send, Calendar, CheckCircle2, ShieldCheck, DollarSign } from 'lucide-react';

export default function ContactFormModal({ isOpen, onClose, type, car }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    // Inspection Info
    inspectDate: '',
    inspectTime: 'morning', // 'morning', 'afternoon'
    // Trade-in Info
    tradeMake: '',
    tradeModel: '',
    tradeYear: '',
    tradeMileage: '',
    tradeCondition: 'Excellent',
    // Financing Info
    financeDownPayment: '20', // percentage
    financeDuration: '36', // months
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save to localStorage so Admin panel can pull it
    const newInquiry = {
      id: 'inq_' + Date.now(),
      date: new Date().toLocaleDateString('en-GB'),
      type: type, // 'general', 'inspect', 'finance', 'trade'
      carName: car ? car.name : 'General Inquiry',
      carPrice: car ? car.price : null,
      status: 'Pending',
      ...formData
    };

    const existing = JSON.parse(localStorage.getItem('dealership_inquiries') || '[]');
    localStorage.setItem('dealership_inquiries', JSON.stringify([newInquiry, ...existing]));

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  // Format currency
  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getTitle = () => {
    switch (type) {
      case 'inspect': return 'Schedule Showroom Inspection';
      case 'finance': return 'Vehicle Financing Request';
      case 'trade': return 'Trade-In / Valuation Swap';
      default: return 'Contact Our Sales Team';
    }
  };

  return (
    <div className="modal-backdrop animate-fade-in">
      <div className="modal-content glass-card">
        <div className="modal-header">
          <h3>{getTitle()}</h3>
          <button className="close-modal-btn" onClick={onClose}><X size={22} /></button>
        </div>

        {submitted ? (
          <div className="success-container animate-fade-in">
            <CheckCircle2 size={60} className="success-icon" />
            <h3>Request Submitted Successfully!</h3>
            <p>
              Your request has been received by the sales desk at Garki Area 11. An advisor will contact you within the next 2 hours.
            </p>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            {car && (
              <div className="selected-car-summary">
                <img src={car.images[0]} alt={car.name} />
                <div>
                  <span className="car-tag">Selected Vehicle</span>
                  <h4>{car.name}</h4>
                  <p>{formatNaira(car.price)}</p>
                </div>
              </div>
            )}

            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="e.g. Aliyu Ibrahim" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="e.g. 0814 555 0192" />
              </div>
              <div className="form-group col-span-2">
                <label>Email Address</label>
                <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="e.g. aliyu@example.com" />
              </div>

              {/* Conditional Form Blocks */}
              {type === 'inspect' && (
                <>
                  <div className="form-group">
                    <label>Preferred Date</label>
                    <input type="date" name="inspectDate" required min={new Date().toISOString().split('T')[0]} value={formData.inspectDate} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Preferred Time Slot</label>
                    <select name="inspectTime" value={formData.inspectTime} onChange={handleChange}>
                      <option value="morning">Morning (9:00 AM - 12:00 PM)</option>
                      <option value="afternoon">Afternoon (1:00 PM - 5:00 PM)</option>
                    </select>
                  </div>
                </>
              )}

              {type === 'trade' && (
                <>
                  <div className="form-separator col-span-2">Your Current Vehicle Details</div>
                  <div className="form-group">
                    <label>Vehicle Make & Brand</label>
                    <input type="text" name="tradeMake" required={type === 'trade'} value={formData.tradeMake} onChange={handleChange} placeholder="e.g. Toyota" />
                  </div>
                  <div className="form-group">
                    <label>Vehicle Model & Trim</label>
                    <input type="text" name="tradeModel" required={type === 'trade'} value={formData.tradeModel} onChange={handleChange} placeholder="e.g. Camry SE" />
                  </div>
                  <div className="form-group">
                    <label>Year of Manufacture</label>
                    <input type="number" name="tradeYear" required={type === 'trade'} min="2000" max={new Date().getFullYear()} value={formData.tradeYear} onChange={handleChange} placeholder="e.g. 2015" />
                  </div>
                  <div className="form-group">
                    <label>Current Mileage (km)</label>
                    <input type="number" name="tradeMileage" required={type === 'trade'} min="0" value={formData.tradeMileage} onChange={handleChange} placeholder="e.g. 115000" />
                  </div>
                  <div className="form-group col-span-2">
                    <label>Overall Mechanical Condition</label>
                    <select name="tradeCondition" value={formData.tradeCondition} onChange={handleChange}>
                      <option value="Excellent">Excellent (No defects, pristine)</option>
                      <option value="Good">Good (Minor wear, runs perfectly)</option>
                      <option value="Fair">Fair (Needs servicing/body repairs)</option>
                      <option value="Needs Work">Needs Attention (Engine defects/damaged)</option>
                    </select>
                  </div>
                </>
              )}

              {type === 'finance' && car && (
                <>
                  <div className="form-separator col-span-2">Loan Financing Breakdown</div>
                  <div className="form-group">
                    <label>Down Payment Percentage (%)</label>
                    <select name="financeDownPayment" value={formData.financeDownPayment} onChange={handleChange}>
                      <option value="10">10% Down Payment ({formatNaira(car.price * 0.1)})</option>
                      <option value="20">20% Down Payment ({formatNaira(car.price * 0.2)})</option>
                      <option value="30">30% Down Payment ({formatNaira(car.price * 0.3)})</option>
                      <option value="50">50% Down Payment ({formatNaira(car.price * 0.5)})</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Loan Duration (Tenure)</label>
                    <select name="financeDuration" value={formData.financeDuration} onChange={handleChange}>
                      <option value="12">12 Months (1 Year)</option>
                      <option value="24">24 Months (2 Years)</option>
                      <option value="36">36 Months (3 Years)</option>
                      <option value="60">60 Months (5 Years)</option>
                    </select>
                  </div>
                  <div className="financing-estimate-box col-span-2">
                    <ShieldCheck size={18} className="icon-gold" />
                    <span>Estimated interest: 12% per annum. Subject to credit scoring at Garki main branch.</span>
                  </div>
                </>
              )}

              <div className="form-group col-span-2">
                <label>Additional Notes / Special Instructions</label>
                <textarea 
                  name="message" 
                  rows="3" 
                  value={formData.message} 
                  onChange={handleChange} 
                  placeholder={type === 'trade' ? "Provide details on custom clearance documents, active faults, etc." : "Provide any questions or request specific times."}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              <Send size={18} /> Submit Application
            </button>
          </form>
        )}
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 105;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .modal-content {
          width: 100%;
          max-width: 600px;
          background: var(--bg-secondary);
          max-height: 90vh;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-color);
        }
        .modal-header h3 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--accent-gold);
        }
        .close-modal-btn {
          color: var(--text-secondary);
        }

        .success-container {
          padding: 50px 30px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .success-icon {
          color: var(--success);
        }
        .success-container p {
          color: var(--text-secondary);
          max-width: 420px;
          line-height: 1.6;
        }

        .modal-form {
          padding: 24px;
        }

        .selected-car-summary {
          display: flex;
          gap: 16px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-md);
          margin-bottom: 20px;
          align-items: center;
        }
        .selected-car-summary img {
          width: 80px;
          height: 60px;
          object-fit: cover;
          border-radius: var(--border-radius-sm);
        }
        .car-tag {
          font-size: 0.65rem;
          text-transform: uppercase;
          color: var(--accent-gold);
          font-weight: 700;
          display: block;
        }
        .selected-car-summary h4 {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .selected-car-summary p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 600;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .col-span-2 {
          grid-column: span 2;
        }

        @media (max-width: 480px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .col-span-2 {
            grid-column: span 1;
          }
        }

        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-group input, 
        .form-group select, 
        .form-group textarea {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 10px 14px;
          border-radius: var(--border-radius-md);
          font-size: 0.9rem;
          transition: border-color var(--transition-fast);
        }
        .form-group input:focus, 
        .form-group select:focus, 
        .form-group textarea:focus {
          border-color: var(--accent-gold-border);
        }

        .form-separator {
          grid-column: span 2;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--accent-gold);
          border-bottom: 1px dashed var(--border-color);
          padding-bottom: 4px;
          margin-top: 10px;
        }
        @media (max-width: 480px) {
          .form-separator {
            grid-column: span 1;
          }
        }

        .financing-estimate-box {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: rgba(197, 168, 128, 0.05);
          border: 1px solid var(--accent-gold-border);
          border-radius: var(--border-radius-md);
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .submit-btn {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
        }
      `}</style>
    </div>
  );
}