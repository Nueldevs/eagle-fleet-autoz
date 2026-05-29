import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, Trash2, ArrowUpDown } from 'lucide-react';
import CarCard from '../components/CarCard';

export default function Inventory({ cars, wishlist, onWishlistToggle, onCompareToggle }) {
  const [searchParams] = useSearchParams();
  const showWishlistOnly = searchParams.get('wishlist') === 'true';

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedBody, setSelectedBody] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [priceRange, setPriceRange] = useState(100000000); // 100 Million
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'price-asc', 'price-desc', 'mileage-asc'

  // Extract unique brands and bodies for buttons
  const brands = ['All', ...new Set(cars.map(c => c.brand))];
  const bodies = ['All', ...new Set(cars.map(c => c.bodyType))];

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('All');
    setSelectedBody('All');
    setSelectedCondition('All');
    setPriceRange(100000000);
    setSortBy('newest');
  };

  // Process and Filter Catalog
  const filteredCars = cars.filter(car => {
    // 1. Saved Wishlist Filtering
    if (showWishlistOnly && !wishlist.includes(car.id)) return false;

    // 2. Search Query Match
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.engine.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 3. Brand Match
    const matchesBrand = selectedBrand === 'All' || car.brand === selectedBrand;

    // 4. Body Type Match
    const matchesBody = selectedBody === 'All' || car.bodyType === selectedBody;

    // 5. Condition Match
    const matchesCondition = selectedCondition === 'All' || car.condition === selectedCondition;

    // 6. Price Match
    const matchesPrice = car.price <= priceRange;

    return matchesSearch && matchesBrand && matchesBody && matchesCondition && matchesPrice;
  });

  // Sort Array
  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === 'newest') return b.year - a.year;
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'mileage-asc') return a.mileage - b.mileage;
    return 0;
  });

  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="showroom-page section">
      <div className="container">
        {/* Page Header */}
        <div className="showroom-title-section">
          {showWishlistOnly ? (
            <h2 className="section-title">Your Saved <span>Wishlist Collection</span></h2>
          ) : (
            <h2 className="section-title">Eagle Fleet <span>Luxury Showroom</span></h2>
          )}
          <p className="section-subtitle">
            {showWishlistOnly 
              ? 'Review your selected dream vehicles. Click inspect on any vehicle to book a physical tour or loan estimate.'
              : 'Browse our prime inventory catalog. Apply deep search parameters and find the perfect drive for Abuja streetscapes.'
            }
          </p>
        </div>

        {/* Dashboard Panels */}
        <div className="showroom-grid">
          {/* Sidebar Filter controls */}
          <aside className="filter-sidebar glass-card">
            <div className="sidebar-header-row">
              <h3><SlidersHorizontal size={18} className="icon-gold" /> Search Filters</h3>
              <button className="reset-filters-btn" onClick={handleResetFilters}>
                <Trash2 size={15} /> Reset
              </button>
            </div>

            <div className="filter-group">
              <label>Search Keyword</label>
              <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input 
                  type="text" 
                  placeholder="e.g. Prado, Mercedes, AMG" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>Brand Manufacturer</label>
              <div className="filter-pills">
                {brands.map(b => (
                  <button 
                    key={b} 
                    className={`filter-pill ${selectedBrand === b ? 'active' : ''}`}
                    onClick={() => setSelectedBrand(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label>Vehicle Price (Max: {formatNaira(priceRange)})</label>
              <input 
                type="range" 
                min="10000000" 
                max="120000000" 
                step="5000000"
                className="price-slider"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
              />
              <div className="slider-limits">
                <span>₦10M</span>
                <span>₦120M</span>
              </div>
            </div>

            <div className="filter-group">
              <label>Body Configuration</label>
              <select value={selectedBody} onChange={(e) => setSelectedBody(e.target.value)}>
                {bodies.map(b => (
                  <option key={b} value={b}>{b === 'All' ? 'All Body Types' : b}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Imported Condition</label>
              <select value={selectedCondition} onChange={(e) => setSelectedCondition(e.target.value)}>
                <option value="All">All Import Conditions</option>
                <option value="Foreign Used">Foreign Used (Tokunbo)</option>
                <option value="Nigerian Used">Nigerian Used (Clean Swap)</option>
              </select>
            </div>
          </aside>

          {/* Catalog Showcase */}
          <div className="catalog-showcase">
            <div className="catalog-controls glass-card">
              <div className="results-count">
                <span>Showing <strong>{sortedCars.length}</strong> luxurious vehicles</span>
              </div>

              <div className="sort-wrapper">
                <ArrowUpDown size={16} className="icon-gold" />
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="newest">Year: Newest first</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="mileage-asc">Mileage: Low to High</option>
                </select>
              </div>
            </div>

            {sortedCars.length === 0 ? (
              <div className="empty-results-box glass-card animate-fade-in">
                <Heart size={48} className="icon-gold mb-16" />
                <h3>No Vehicles Match Your Search</h3>
                <p>Try resetting your sidebar filters, adjusting the price slider, or custom order a vehicle using our bespoke sourcing program.</p>
                <button className="btn btn-primary btn-small mt-16" onClick={handleResetFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid-2 animate-fade-in">
                {sortedCars.map(car => (
                  <CarCard 
                    key={car.id} 
                    car={car}
                    isWishlisted={wishlist.includes(car.id)}
                    onWishlistToggle={onWishlistToggle}
                    onCompareToggle={onCompareToggle}
                    triggerModal={() => {}}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .showroom-page {
          background: var(--bg-primary);
        }

        .showroom-title-section {
          margin-bottom: 40px;
        }

        .showroom-grid {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 32px;
          align-items: flex-start;
        }
        @media (max-width: 900px) {
          .showroom-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Sidebar filters */
        .filter-sidebar {
          padding: 30px 24px;
          background: var(--bg-secondary);
          position: sticky;
          top: 100px;
        }

        .sidebar-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 16px;
        }
        .sidebar-header-row h3 {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .reset-filters-btn {
          font-size: 0.8rem;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 4px;
          transition: color var(--transition-fast);
        }
        .reset-filters-btn:hover {
          color: var(--danger);
        }

        .filter-group {
          margin-bottom: 24px;
        }
        .filter-group label {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-secondary);
          margin-bottom: 10px;
          display: block;
          letter-spacing: 0.5px;
        }

        .search-input-wrapper {
          position: relative;
        }
        .search-input-wrapper input {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 12px 16px 12px 42px;
          border-radius: var(--border-radius-md);
          font-size: 0.9rem;
          transition: border-color var(--transition-fast);
        }
        .search-input-wrapper input:focus {
          border-color: var(--accent-gold-border);
        }
        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .filter-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .filter-pill {
          padding: 6px 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-full);
          font-size: 0.8rem;
          font-weight: 500;
          transition: all var(--transition-fast);
        }
        .filter-pill:hover, 
        .filter-pill.active {
          background: var(--accent-gold-light);
          border-color: var(--accent-gold);
          color: var(--accent-gold);
        }

        .price-slider {
          width: 100%;
          accent-color: var(--accent-gold);
          margin-bottom: 8px;
        }
        .slider-limits {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .filter-sidebar select {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 12px 14px;
          border-radius: var(--border-radius-md);
          font-size: 0.9rem;
          outline: none;
        }

        /* Catalog container */
        .catalog-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 24px;
          background: var(--bg-secondary);
          margin-bottom: 24px;
        }
        @media (max-width: 480px) {
          .catalog-controls {
            flex-direction: column;
            gap: 12px;
            align-items: stretch;
          }
        }
        .results-count {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .sort-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sort-wrapper select {
          background: none;
          border: none;
          color: var(--text-primary);
          font-size: 0.9rem;
          font-weight: 600;
          outline: none;
          cursor: pointer;
        }

        .empty-results-box {
          text-align: center;
          padding: 60px 40px;
          background: var(--bg-secondary);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .empty-results-box p {
          max-width: 400px;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .mb-16 { margin-bottom: 16px; }
        .mt-16 { margin-top: 16px; }
      `}</style>
    </div>
  );
}