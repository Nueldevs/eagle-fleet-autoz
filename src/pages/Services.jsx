import React, { useState } from 'react';
import { Shield, RotateCcw, Building2, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function Services({ triggerModal }) {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: "Are the vehicle customs clearance duties fully cleared?",
      a: "Yes, absolutely. Integrity is our core value. Every single vehicle imported by Eagle Fleet Autoz has its customs duty fully cleared and custom papers completely paid at the Nigerian port. Complete documents, including the customs release receipt, are handed over to you immediately upon purchase."
    },
    {
      q: "How does the flexible financing loan scheme work?",
      a: "We partner with leading Nigerian banks (Access Bank, GTBank, Zenith, and Stanbic IBTC). You select your dream car, apply via our form, and provide basic credit credentials. With a down payment starting at just 10% to 20%, you can stretch the remaining balance over 12 to 60 months with highly competitive interest rates."
    },
    {
      q: "Can I swap my current car for a showroom upgrade?",
      a: "Yes! Our Trade-In Swap engine allows you to bring your current Nigerian or foreign used vehicle to our showroom at Garki Area 11. Our mechanics will conduct a comprehensive valuation assessment, and we will deduct the calculated value from the price of your new dream car. You only pay the difference!"
    },
    {
      q: "Where is your showroom located, and can I inspect on Sundays?",
      a: "Our prime showroom is located at Plot 1042, Garki Area 11, Off Herbert Macaulay Way, Abuja. We are open Monday to Saturday from 9:00 AM to 6:00 PM. Inspections on Sundays are strictly by special appointment—please contact our sales desk ahead of time to book."
    }
  ];

  const tradeSteps = [
    {
      step: '01',
      title: 'Submit Specifications',
      desc: 'Use our online Trade-In form to enter details about your current vehicle (Brand, Model, Year, Mileage, and mechanical faults).'
    },
    {
      step: '02',
      title: 'Showroom Valuation',
      desc: 'Bring your vehicle to Garki Area 11 for a quick, 20-minute physical inspection by our certified evaluators.'
    },
    {
      step: '03',
      title: 'Swap Keys & Drive',
      desc: 'Once we agree on a valuation price, we deduct it from your new purchase. Sign paperworks, swap keys, and drive off!'
    }
  ];

  const partners = [
    { name: 'Access Bank', logo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=200' },
    { name: 'GTBank', logo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=200' },
    { name: 'Zenith Bank', logo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=200' },
    { name: 'Stanbic IBTC', logo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=200' }
  ];

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="services-hero">
        <div className="services-hero-overlay" />
        <div className="container hero-content text-center animate-fade-in">
          <h2>Dealership <span>Services & Solutions</span></h2>
          <p>
            From pre-cleared custom imports to flexible local financing and seamless trade-ins, we handle all the logistics so you can focus on the drive.
          </p>
        </div>
      </section>

      {/* Services Breakdowns */}
      <section className="section services-grid-section">
        <div className="container grid-3">
          <div className="service-desc-card glass-card">
            <Shield className="icon-gold mb-20" size={40} />
            <h3>Custom Sourcing & Shipping</h3>
            <p>
              Don't compromise. We source certified luxury sedans, pickups, and heavy SUVs directly from leading auctions in the US, Europe, and Canada. We manage shipping, complete Nigeria Customs clearances, and deliver directly to Abuja with full papers.
            </p>
            <button className="btn btn-outline btn-small mt-20" onClick={() => triggerModal('general')}>Request Custom Sourcing</button>
          </div>

          <div className="service-desc-card glass-card">
            <Building2 className="icon-gold mb-20" size={40} />
            <h3>Partner Loan Financing</h3>
            <p>
              Drive your dream car today. Through our close partnerships with Access Bank, Zenith, and GTBank, we offer flexible auto loans that allow you to pay as low as 10% cash down payment and finance the rest with transparent interest rates over a multi-year term.
            </p>
            <button className="btn btn-outline btn-small mt-20" onClick={() => triggerModal('general')}>Financing Inquiry</button>
          </div>

          <div className="service-desc-card glass-card">
            <RotateCcw className="icon-gold mb-20" size={40} />
            <h3>Trade-In & Vehicle Swap</h3>
            <p>
              Looking to sell your current car? Avoid sketchy online buyers. Bring your car to our showroom for a reliable valuation. We accept foreign used and well-maintained Nigerian used vehicles in exchange for premium showroom upgrades.
            </p>
            <button className="btn btn-outline btn-small mt-20" onClick={() => triggerModal('trade')}>Apply for Valuation Swap</button>
          </div>
        </div>
      </section>

      {/* Trade-in Workflow Steps */}
      <section className="section workflow-section">
        <div className="container">
          <h2 className="section-title">The <span>Trade-in Workflow</span></h2>
          <p className="section-subtitle">How to easily swap your current vehicle for a premium upgrade at Garki showroom.</p>

          <div className="grid-3 workflow-grid">
            {tradeSteps.map((s, idx) => (
              <div key={idx} className="workflow-step-card glass-card">
                <span className="step-num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section faq-section">
        <div className="container">
          <h2 className="section-title">Frequently <span>Asked Questions</span></h2>
          <p className="section-subtitle">Get answers to critical questions about customs clearance, inspections, and financing.</p>

          <div className="faq-accordion-list">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className={`faq-item glass-card ${isOpen ? 'open' : ''}`} onClick={() => toggleFaq(idx)}>
                  <div className="faq-question-row">
                    <h4><HelpCircle size={18} className="icon-gold" style={{ flexShrink: 0 }} /> {faq.q}</h4>
                    <button className="faq-toggle-btn">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                  </div>
                  {isOpen && (
                    <div className="faq-answer-row animate-fade-in">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        .services-hero {
          position: relative;
          padding: 80px 0;
          background: linear-gradient(135deg, #0a0a0c, #141418);
          border-bottom: 1px solid var(--border-color);
        }
        .services-hero h2 {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 12px;
        }
        .services-hero p {
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.1rem;
        }

        .service-desc-card {
          padding: 40px 30px;
        }
        .service-desc-card h3 {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .service-desc-card p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* Trade in steps */
        .workflow-step-card {
          padding: 40px 30px;
          position: relative;
        }
        .step-num {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 800;
          color: var(--accent-gold-border);
          display: block;
          margin-bottom: 10px;
          line-height: 1;
        }
        .workflow-step-card h3 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .workflow-step-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* FAQ Styling */
        .faq-accordion-list {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          padding: 20px 24px;
          cursor: pointer;
          transition: border-color var(--transition-fast);
        }
        .faq-item.open {
          border-color: var(--accent-gold-border);
        }

        .faq-question-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .faq-question-row h4 {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-primary);
        }
        
        .faq-toggle-btn {
          color: var(--text-muted);
        }

        .faq-answer-row {
          margin-top: 14px;
          border-top: 1px solid var(--border-color);
          padding-top: 14px;
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .mb-20 { margin-bottom: 20px; }
        .mt-20 { margin-top: 20px; }
      `}</style>
    </div>
  );
}