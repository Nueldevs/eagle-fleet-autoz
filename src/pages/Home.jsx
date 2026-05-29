import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, Award, RotateCcw, ThumbsUp, Compass, ArrowRight } from 'lucide-react';
import Carousel from '../components/Carousel';
import CarCard from '../components/CarCard';

export default function Home({ cars, wishlist, onWishlistToggle, onCompareToggle, triggerModal }) {
  const featuredCars = cars.filter(c => c.featured).slice(0, 3);

  const stats = [
    { value: '150+', label: 'Luxury Cars Cleared' },
    { value: '99%', label: 'Satisfied Abuja Clients' },
    { value: '₦2.5B+', label: 'Financed Loan Options' },
    { value: '100%', label: 'Customs Duty Cleared' }
  ];

  const benefits = [
    {
      icon: <Shield className="icon-gold" size={32} />,
      title: "Abuja Customs Duty Fully Paid",
      desc: "Every single vehicle in our Garki Area 11 showroom comes with completely genuine customs clearance papers and duty receipts. Zero complications, absolute peace of mind."
    },
    {
      icon: <Award className="icon-gold" size={32} />,
      title: "100% Certified Luxury Inspections",
      desc: "All sedans, SUVs, and pickups undergo rigorous mechanical checks by certified technicians. We offer only prime Tokunbo imports and clean local trades."
    },
    {
      icon: <RotateCcw className="icon-gold" size={32} />,
      title: "Bespoke Trade-In Swaps",
      desc: "Looking to upgrade your drive? Bring your current vehicle to our station. Get an instant, fair valuation assessment and slide easily into a premium upgrade."
    }
  ];

  const testimonials = [
    {
      quote: "Buying my GLE 450 from Eagle Fleet Autoz was incredibly smooth. They handled the Abuja vehicle registration and delivered the car directly with all original customs papers. Outstanding dealership!",
      author: "Barr. Chidi Okafor",
      role: "Corporate Counsel, Maitama"
    },
    {
      quote: "Their financing option is hands down the best in town. I was able to secure my Toyota Prado VXL with an affordable down payment. Transparent rates and high professional standards.",
      author: "Hajiya Aisha Bello",
      role: "CEO, Garki Area 11"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-overlay" />
        <div className="container hero-container animate-fade-in">
          <div className="hero-badge">
            <Sparkles size={16} className="icon-gold" />
            <span>Abuja's Premier Dealership</span>
          </div>
          <h1>
            Experience the Gold Standard in <span>Luxury Driving</span>
          </h1>
          <p className="hero-subtitle-text">
            Explore certified foreign used luxury SUVs, Sedans, and Pickups with fully paid Abuja customs clearance duty and premium local dealer financing plans.
          </p>

          <div className="hero-cta-buttons">
            <Link to="/inventory" className="btn btn-primary">
              Browse Showroom <ArrowRight size={18} />
            </Link>
            <button className="btn btn-secondary" onClick={() => triggerModal('general')}>
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          {stats.map((s, idx) => (
            <div key={idx} className="stat-card glass-card">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Sliders Showcase */}
      <section className="section featured-section">
        <div className="container">
          <h2 className="section-title">Showcase <span>Featured Arrivals</span></h2>
          <p className="section-subtitle">
            Hover and explore our fresh shipments. Prime specifications, certified imports, and unmatched elegance.
          </p>
          <Carousel cars={cars} triggerModal={triggerModal} />
        </div>
      </section>

      {/* Hot Showroom Grid */}
      <section className="section showroom-section">
        <div className="container">
          <div className="showroom-header">
            <h2 className="section-title text-left">Pristine <span>Showroom Grid</span></h2>
            <Link to="/inventory" className="btn btn-outline btn-small view-all-btn">
              View Showroom Catalog <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid-3">
            {featuredCars.map(car => (
              <CarCard 
                key={car.id} 
                car={car}
                isWishlisted={wishlist.includes(car.id)}
                onWishlistToggle={onWishlistToggle}
                onCompareToggle={onCompareToggle}
                isCompared={false}
                triggerModal={triggerModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section benefits-section">
        <div className="container">
          <h2 className="section-title">The <span>Eagle Fleet Advantage</span></h2>
          <p className="section-subtitle">
            Built on integrity, certified quality, and Abuja's most customer-centric luxury auto purchase workflows.
          </p>
          
          <div className="grid-3">
            {benefits.map((b, idx) => (
              <div key={idx} className="benefit-card glass-card">
                <div className="benefit-icon-wrapper">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonial-section">
        <div className="container">
          <h2 className="section-title">Abuja <span>Client Reviews</span></h2>
          <p className="section-subtitle">
            Hear from distinguished professionals and corporate leaders who have experienced the gold standard.
          </p>
          
          <div className="grid-2">
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card glass-card">
                <p className="quote-text">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="author-details">
                    <h4>{t.author}</h4>
                    <p>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Sourcing CTA */}
      <section className="cta-banner-section section">
        <div className="container">
          <div className="cta-banner glass-card">
            <div className="cta-content">
              <h3>Custom Order Your Dream Vehicle</h3>
              <p>
                Can't find your exact specification in stock? We coordinate custom foreign sourcing and direct Abuja shipping from major global auctions with guaranteed customs clearances.
              </p>
            </div>
            <div className="cta-action">
              <button className="btn btn-primary" onClick={() => triggerModal('general')}>
                Request Bespoke Sourcing
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 80vh;
          background-image: url('/abuja_hero_bg.png');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 100px 0;
          text-align: center;
        }

        .hero-bg-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(10, 10, 12, 0.95), rgba(10, 10, 12, 0.75));
          z-index: 1;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          max-width: 800px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(197, 168, 128, 0.08);
          border: 1px solid var(--accent-gold-border);
          border-radius: var(--border-radius-full);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-gold);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 24px;
        }

        .hero-container h1 {
          font-family: var(--font-heading);
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 20px;
          letter-spacing: -1px;
          color: #ffffff; /* FORCE white color in both themes */
        }
        .hero-container h1 span {
          color: var(--accent-gold);
          background: linear-gradient(135deg, var(--accent-gold), #ffffff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @media (max-width: 768px) {
          .hero-container h1 {
            font-size: 2.3rem;
          }
        }

        .hero-subtitle-text {
          font-size: 1.15rem;
          color: #e5e7eb; /* FORCE light color in both themes */
          max-width: 650px;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .hero-cta-buttons {
          display: flex;
          gap: 16px;
        }
        .hero-cta-buttons .btn-secondary {
          color: #ffffff !important;
          border-color: rgba(255, 255, 255, 0.25) !important;
          background: rgba(255, 255, 255, 0.05) !important;
        }
        .hero-cta-buttons .btn-secondary:hover {
          background: var(--accent-gold-light) !important;
          border-color: var(--accent-gold) !important;
          color: var(--accent-gold) !important;
        }
        @media (max-width: 480px) {
          .hero-cta-buttons {
            flex-direction: column;
            width: 100%;
            padding: 0 20px;
          }
        }

        /* Stats Banner */
        .stats-section {
          position: relative;
          z-index: 5;
          margin-top: -60px;
          padding-bottom: 40px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        .stat-card {
          padding: 24px;
          text-align: center;
          background: var(--bg-secondary);
        }
        .stat-card h3 {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--accent-gold);
          margin-bottom: 6px;
        }
        .stat-card p {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        /* Showroom header */
        .showroom-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
        }
        @media (max-width: 768px) {
          .showroom-header {
            flex-direction: column;
            align-items: center;
            gap: 16px;
            text-align: center;
          }
        }
        .showroom-header .section-title {
          margin-bottom: 0;
        }

        /* Benefit Cards */
        .benefit-card {
          padding: 40px 30px;
          text-align: center;
        }
        .benefit-icon-wrapper {
          width: 70px;
          height: 70px;
          border-radius: var(--border-radius-lg);
          background: var(--accent-gold-light);
          border: 1px solid var(--accent-gold-border);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
          color: var(--accent-gold);
        }
        .benefit-card h3 {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .benefit-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Testimonials */
        .testimonial-card {
          padding: 40px;
          position: relative;
        }
        .quote-text {
          font-size: 1.1rem;
          line-height: 1.7;
          color: var(--text-primary);
          font-style: italic;
          margin-bottom: 24px;
        }
        .testimonial-author h4 {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--accent-gold);
        }
        .testimonial-author p {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        /* CTA Banner */
        .cta-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 40px 60px;
          background: linear-gradient(135deg, var(--bg-secondary), rgba(197, 168, 128, 0.05));
        }
        @media (max-width: 900px) {
          .cta-banner {
            flex-direction: column;
            text-align: center;
            gap: 24px;
            padding: 30px;
          }
        }

        .cta-content h3 {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .cta-content p {
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
}