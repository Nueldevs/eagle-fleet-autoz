import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, Car, Check } from 'lucide-react';
import CarCard from '../components/CarCard';

export default function AIRecommend({ cars }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    budget: '',     // 'low' (<30M), 'mid' (30-60M), 'high' (>60M)
    style: '',      // 'Sedan', 'SUV', 'Pickup'
    usage: ''       // 'commute', 'prestige', 'rugged'
  });
  const [results, setResults] = useState([]);

  const handleSelectAnswer = (field, value) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      processRecommendations();
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const processRecommendations = () => {
    // Recommendation Matching Heuristics
    const matched = cars.filter(car => {
      if (car.status !== 'Available') return false;

      // 1. Budget matches
      let matchesBudget = false;
      if (answers.budget === 'low') matchesBudget = car.price < 30000000;
      if (answers.budget === 'mid') matchesBudget = car.price >= 30000000 && car.price <= 60000000;
      if (answers.budget === 'high') matchesBudget = car.price > 60000000;

      // 2. Body Style matches
      const matchesStyle = car.bodyType === answers.style;

      // 3. Usage hints (fuzzy checks on fuel/drivetrain/mileage)
      let matchesUsage = true;
      if (answers.usage === 'rugged') {
        matchesUsage = car.drivetrain.includes('4WD') || car.drivetrain.includes('AWD') || car.fuelType === 'Diesel';
      }
      if (answers.usage === 'commute') {
        matchesUsage = car.mileage < 80000 && car.price < 60000000;
      }
      if (answers.usage === 'prestige') {
        matchesUsage = car.price > 40000000 || car.featured;
      }

      // Return true if matches budget or style (broad matching to ensure results)
      return matchesBudget && matchesStyle && matchesUsage;
    });

    // Fallback: If no strict matches, relax usage filters
    if (matched.length === 0) {
      const relaxed = cars.filter(car => {
        if (car.status !== 'Available') return false;
        let matchesBudget = false;
        if (answers.budget === 'low') matchesBudget = car.price < 35000000;
        if (answers.budget === 'mid') matchesBudget = car.price >= 25000000 && car.price <= 65000000;
        if (answers.budget === 'high') matchesBudget = car.price > 50000000;
        
        return matchesBudget && car.bodyType === answers.style;
      });
      setResults(relaxed);
    } else {
      setResults(matched);
    }
    
    setStep(4); // Show Results
  };

  const handleResetQuiz = () => {
    setStep(1);
    setAnswers({ budget: '', style: '', usage: '' });
    setResults([]);
  };

  return (
    <div className="recommend-page section">
      <div className="container recommend-container">
        
        {step < 4 ? (
          /* Quiz Interface */
          <div className="quiz-card glass-card animate-fade-in">
            <div className="quiz-header">
              <div className="quiz-badge">
                <Sparkles size={16} className="icon-gold animate-pulse-glow" />
                <span>AI Recommendation Engine</span>
              </div>
              <div className="step-dots">
                <span className={`step-dot ${step >= 1 ? 'active' : ''}`} />
                <span className={`step-dot ${step >= 2 ? 'active' : ''}`} />
                <span className={`step-dot ${step >= 3 ? 'active' : ''}`} />
              </div>
            </div>

            {/* Step 1: Budget Selection */}
            {step === 1 && (
              <div className="quiz-step animate-fade-in">
                <h2>Define your showroom <span>purchase budget</span>?</h2>
                <p>We accommodate flexible financing, select your primary cash cap range.</p>
                <div className="quiz-options-grid">
                  <button 
                    className={`quiz-option-btn ${answers.budget === 'low' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('budget', 'low')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Under ₦30 Million</h4>
                    <p>Ideal for clean city sedans and daily fuel-efficient commutes.</p>
                    {answers.budget === 'low' && <Check className="check-icon" />}
                  </button>
                  <button 
                    className={`quiz-option-btn ${answers.budget === 'mid' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('budget', 'mid')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>₦30M - ₦60 Million</h4>
                    <p>Accommodates luxury sedans and family mid-sized SUVs.</p>
                    {answers.budget === 'mid' && <Check className="check-icon" />}
                  </button>
                  <button 
                    className={`quiz-option-btn ${answers.budget === 'high' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('budget', 'high')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Above ₦60 Million</h4>
                    <p>Command the road with high-ticket executive bulletproof SUVs.</p>
                    {answers.budget === 'high' && <Check className="check-icon" />}
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Body Style Selection */}
            {step === 2 && (
              <div className="quiz-step animate-fade-in">
                <h2>What <span>body configuration</span> suits you best?</h2>
                <p>Select your preferred cabin space and overall road stance.</p>
                <div className="quiz-options-grid">
                  <button 
                    className={`quiz-option-btn ${answers.style === 'Sedan' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('style', 'Sedan')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Executive Sedan</h4>
                    <p>Sleek proportions, outstanding economy, elegant business look.</p>
                    {answers.style === 'Sedan' && <Check className="check-icon" />}
                  </button>
                  <button 
                    className={`quiz-option-btn ${answers.style === 'SUV' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('style', 'SUV')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Premium SUV</h4>
                    <p>Comfortable high-ride seating, high security presence in city streets.</p>
                    {answers.style === 'SUV' && <Check className="check-icon" />}
                  </button>
                  <button 
                    className={`quiz-option-btn ${answers.style === 'Pickup' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('style', 'Pickup')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Rugged 4x4 Pickup</h4>
                    <p>Durable load capacity bed, heavy suspension off-road utility.</p>
                    {answers.style === 'Pickup' && <Check className="check-icon" />}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Usage Profile Selection */}
            {step === 3 && (
              <div className="quiz-step animate-fade-in">
                <h2>What is the primary <span>daily driving usage</span>?</h2>
                <p>We configure mechanical recommendations tailored to your expected routes.</p>
                <div className="quiz-options-grid">
                  <button 
                    className={`quiz-option-btn ${answers.usage === 'commute' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('usage', 'commute')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Daily Abuja Commute</h4>
                    <p>City streets, short business stops, focus on high mileage reliability.</p>
                    {answers.usage === 'commute' && <Check className="check-icon" />}
                  </button>
                  <button 
                    className={`quiz-option-btn ${answers.usage === 'prestige' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('usage', 'prestige')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Executive Prestige</h4>
                    <p>VIP airport run, high profile diplomatic meetings, bulletproof comfort.</p>
                    {answers.usage === 'prestige' && <Check className="check-icon" />}
                  </button>
                  <button 
                    className={`quiz-option-btn ${answers.usage === 'rugged' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('usage', 'rugged')}
                  >
                    <Car size={32} className="option-icon" />
                    <h4>Interstate Off-road Travels</h4>
                    <p>Gravel road trip, high security 4x4 grip, fuel capacity diesel.</p>
                    {answers.usage === 'rugged' && <Check className="check-icon" />}
                  </button>
                </div>
              </div>
            )}

            <div className="quiz-controls-row">
              <button 
                className="btn btn-outline" 
                onClick={handlePrevStep}
                disabled={step === 1}
              >
                <ArrowLeft size={16} /> Back
              </button>
              
              <button 
                className="btn btn-primary"
                onClick={handleNextStep}
                disabled={
                  (step === 1 && !answers.budget) ||
                  (step === 2 && !answers.style) ||
                  (step === 3 && !answers.usage)
                }
              >
                {step === 3 ? 'Get Recommendations' : 'Next Step'} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          /* Results Showcase */
          <div className="results-wrapper animate-fade-in">
            <div className="results-header-card glass-card">
              <div>
                <span className="ai-badge"><Sparkles size={14} className="icon-gold animate-pulse-glow" /> Matches Found</span>
                <h2>AI Recommended <span>Vehicles</span></h2>
                <p>We found {results.length} available showroom cars matching your exact budget and lifestyle answers.</p>
              </div>
              <button className="btn btn-secondary btn-small" onClick={handleResetQuiz}>
                <RefreshCw size={15} /> Restart Quiz
              </button>
            </div>

            {results.length === 0 ? (
              <div className="empty-results glass-card text-center">
                <Car size={48} className="icon-gold mb-16" />
                <h3>No Strict Matching Vehicles</h3>
                <p>We do not have vehicles matching those exact tags in stock today. Please customize an order or change filters.</p>
                <button className="btn btn-primary mt-16" onClick={handleResetQuiz}>Restart Quiz</button>
              </div>
            ) : (
              <div className="grid-3">
                {results.map(car => (
                  <CarCard 
                    key={car.id} 
                    car={car}
                    isWishlisted={false}
                    onWishlistToggle={() => {}}
                    onCompareToggle={() => {}}
                    isCompared={false}
                    triggerModal={() => {}}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .recommend-container {
          max-width: 900px !important;
        }

        .quiz-card {
          padding: 40px;
          background: var(--bg-secondary);
        }
        @media (max-width: 768px) {
          .quiz-card {
            padding: 24px;
          }
        }

        .quiz-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 20px;
        }

        .quiz-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-gold);
          text-transform: uppercase;
        }

        .step-dots {
          display: flex;
          gap: 8px;
        }
        .step-dot {
          width: 24px;
          height: 4px;
          border-radius: var(--border-radius-full);
          background: var(--border-color);
          transition: all var(--transition-fast);
        }
        .step-dot.active {
          background: var(--accent-gold);
        }

        .quiz-step h2 {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .quiz-step h2 span {
          color: var(--accent-gold);
        }
        .quiz-step p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin-bottom: 30px;
        }

        .quiz-options-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 40px;
        }
        @media (max-width: 768px) {
          .quiz-options-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        .quiz-option-btn {
          padding: 30px 20px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-lg);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          position: relative;
          transition: all var(--transition-normal);
        }
        .quiz-option-btn:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: var(--accent-gold-border);
        }
        .quiz-option-btn.selected {
          background: var(--accent-gold-light);
          border-color: var(--accent-gold);
          box-shadow: var(--glow-shadow);
        }

        .option-icon {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .quiz-option-btn.selected .option-icon,
        .quiz-option-btn:hover .option-icon {
          color: var(--accent-gold);
        }

        .quiz-option-btn h4 {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .quiz-option-btn p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 0;
          line-height: 1.5;
        }

        .check-icon {
          position: absolute;
          top: 16px;
          right: 16px;
          color: var(--accent-gold);
          background: rgba(197, 168, 128, 0.15);
          width: 24px;
          height: 24px;
          border-radius: var(--border-radius-full);
          padding: 4px;
        }

        .quiz-controls-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        /* Results panel */
        .results-header-card {
          padding: 30px;
          background: var(--bg-secondary);
          margin-bottom: 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }
        @media (max-width: 600px) {
          .results-header-card {
            flex-direction: column;
            text-align: center;
          }
        }
        .ai-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-gold);
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .results-header-card h2 {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 700;
        }
        .results-header-card h2 span {
          color: var(--accent-gold);
        }
        .results-header-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .empty-results {
          padding: 60px 40px;
          background: var(--bg-secondary);
        }
      `}</style>
    </div>
  );
}