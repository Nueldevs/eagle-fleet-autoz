import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Trash2, ListFilter, ClipboardList, Check, UserCheck, RefreshCw, Layers } from 'lucide-react';

export default function AdminPanel({ cars, syncInventory, onLogout }) {
  const [tab, setTab] = useState('catalog'); // 'catalog', 'leads'
  const [leads, setLeads] = useState([]);
  
  // Add/Edit Car Form States
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [newCar, setNewCar] = useState({
    name: '',
    brand: '',
    year: new Date().getFullYear(),
    price: '',
    condition: 'Foreign Used',
    bodyType: 'SUV',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '',
    engine: '',
    color: '',
    drivetrain: 'AWD',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'
  });

  // Pull local storage inquiries (Leads)
  const refreshLeads = () => {
    const saved = JSON.parse(localStorage.getItem('dealership_inquiries') || '[]');
    setLeads(saved);
  };

  useEffect(() => {
    refreshLeads();
  }, []);

  const handleToggleSold = (carId) => {
    const updated = cars.map(car => {
      if (car.id === carId) {
        return { ...car, status: car.status === 'Available' ? 'Sold' : 'Available' };
      }
      return car;
    });
    syncInventory(updated);
  };

  const handleDeleteCar = (carId) => {
    if (window.confirm("Are you sure you want to permanently delete this vehicle from the inventory database?")) {
      const updated = cars.filter(car => car.id !== carId);
      syncInventory(updated);
    }
  };

  const handleResolveLead = (leadId) => {
    const updated = leads.map(l => {
      if (l.id === leadId) {
        return { ...l, status: 'Resolved' };
      }
      return l;
    });
    setLeads(updated);
    localStorage.setItem('dealership_inquiries', JSON.stringify(updated));
  };

  const handleAddCarSubmit = (e) => {
    e.preventDefault();
    
    const addedCar = {
      id: Date.now(),
      name: newCar.name,
      brand: newCar.brand,
      year: Number(newCar.year),
      price: Number(newCar.price),
      condition: newCar.condition,
      bodyType: newCar.bodyType,
      transmission: newCar.transmission,
      fuelType: newCar.fuelType,
      mileage: Number(newCar.mileage),
      engine: newCar.engine,
      color: newCar.color,
      drivetrain: newCar.drivetrain,
      description: newCar.description,
      images: [newCar.imageUrl, 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'],
      status: 'Available',
      featured: true
    };

    const updated = [addedCar, ...cars];
    syncInventory(updated);

    // Reset Form
    setNewCar({
      name: '',
      brand: '',
      year: new Date().getFullYear(),
      price: '',
      condition: 'Foreign Used',
      bodyType: 'SUV',
      transmission: 'Automatic',
      fuelType: 'Petrol',
      mileage: '',
      engine: '',
      color: '',
      drivetrain: 'AWD',
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'
    });
    setShowAddForm(false);
  };

  const handleEditCarSubmit = (e) => {
    e.preventDefault();
    const updated = cars.map(car => {
      if (car.id === editingCar.id) {
        return {
          ...editingCar,
          year: Number(editingCar.year),
          price: Number(editingCar.price),
          mileage: Number(editingCar.mileage)
        };
      }
      return car;
    });
    syncInventory(updated);
    setEditingCar(null);
  };

  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="admin-panel-page section">
      <div className="container">
        
        {/* Dashboard Header Bar */}
        <div className="admin-header-row glass-card">
          <div className="admin-title">
            <span className="badge badge-gold">Staff Active Session</span>
            <h2>Dealership Operations Console</h2>
          </div>
          <div className="header-actions">
            <button className="btn btn-outline btn-small" onClick={refreshLeads}>
              <RefreshCw size={14} /> Refresh Leads
            </button>
            <button className="btn btn-danger btn-small" onClick={onLogout}>
              <LogOut size={14} /> End Session
            </button>
          </div>
        </div>

        {/* Console Nav Tabs */}
        <div className="console-tabs-row mb-24">
          <button 
            className={`tab-btn glass-card ${tab === 'catalog' ? 'active' : ''}`}
            onClick={() => setTab('catalog')}
          >
            <Layers size={18} /> Showroom Catalog CRUD ({cars.length})
          </button>
          <button 
            className={`tab-btn glass-card ${tab === 'leads' ? 'active' : ''}`}
            onClick={() => setTab('leads')}
          >
            <ClipboardList size={18} /> Client Leads & Inquiries ({leads.length})
          </button>
        </div>

        {/* Tab 1: Catalog CRUD Controls */}
        {tab === 'catalog' && (
          <div className="catalog-tab-content animate-fade-in">
            <div className="content-action-header mb-24">
              <h3>Vehicles Database</h3>
              <button className="btn btn-primary btn-small" onClick={() => setShowAddForm(!showAddForm)}>
                <Plus size={16} /> {showAddForm ? 'Cancel Add Form' : 'Add Showroom Vehicle'}
              </button>
            </div>

            {/* Add Vehicle Glassmorphic form */}
            {showAddForm && (
              <form className="add-vehicle-form glass-card animate-fade-in mb-24" onSubmit={handleAddCarSubmit}>
                <h3>Create New Showroom Listing</h3>
                <div className="form-grid mb-20">
                  <div className="form-group">
                    <label>Vehicle Model Name</label>
                    <input type="text" required placeholder="e.g. Mercedes-Benz C300" value={newCar.name} onChange={(e) => setNewCar(prev=>({...prev, name: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Brand Manufacturer</label>
                    <input type="text" required placeholder="e.g. Mercedes" value={newCar.brand} onChange={(e) => setNewCar(prev=>({...prev, brand: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Showroom Price (₦)</label>
                    <input type="number" required placeholder="e.g. 45000000" value={newCar.price} onChange={(e) => setNewCar(prev=>({...prev, price: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Year of Manufacture</label>
                    <input type="number" required min="2000" max={new Date().getFullYear()+1} value={newCar.year} onChange={(e) => setNewCar(prev=>({...prev, year: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Odometer Mileage (km)</label>
                    <input type="number" required placeholder="e.g. 24000" value={newCar.mileage} onChange={(e) => setNewCar(prev=>({...prev, mileage: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Mechanical Engine Block</label>
                    <input type="text" required placeholder="e.g. 2.0L Turbo 4-Cylinder" value={newCar.engine} onChange={(e) => setNewCar(prev=>({...prev, engine: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Exterior Paint Color</label>
                    <input type="text" required placeholder="e.g. Selenite Grey" value={newCar.color} onChange={(e) => setNewCar(prev=>({...prev, color: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Imported Condition</label>
                    <select value={newCar.condition} onChange={(e) => setNewCar(prev=>({...prev, condition: e.target.value}))}>
                      <option value="Foreign Used">Foreign Used (Tokunbo)</option>
                      <option value="Nigerian Used">Nigerian Used (Clean Swap)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Body Type</label>
                    <select value={newCar.bodyType} onChange={(e) => setNewCar(prev=>({...prev, bodyType: e.target.value}))}>
                      <option value="SUV">SUV (High-ride)</option>
                      <option value="Sedan">Sedan (Sleek Salon)</option>
                      <option value="Pickup">Pickup (Rugged 4x4)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Transmission</label>
                    <select value={newCar.transmission} onChange={(e) => setNewCar(prev=>({...prev, transmission: e.target.value}))}>
                      <option value="Automatic">Automatic (Steptronic)</option>
                      <option value="Manual">Manual</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Fuel Type</label>
                    <select value={newCar.fuelType} onChange={(e) => setNewCar(prev=>({...prev, fuelType: e.target.value}))}>
                      <option value="Petrol">Petrol (Octane 95)</option>
                      <option value="Diesel">Diesel</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Drivetrain Type</label>
                    <select value={newCar.drivetrain} onChange={(e) => setNewCar(prev=>({...prev, drivetrain: e.target.value}))}>
                      <option value="FWD">FWD (Front Wheel Drive)</option>
                      <option value="RWD">RWD (Rear Wheel Drive)</option>
                      <option value="AWD">AWD / 4x4</option>
                    </select>
                  </div>
                  <div className="form-group col-span-2">
                    <label>High-Resolution Catalog Image URL</label>
                    <input type="text" required value={newCar.imageUrl} onChange={(e) => setNewCar(prev=>({...prev, imageUrl: e.target.value}))} />
                  </div>
                  <div className="form-group col-span-2">
                    <label>Vehicle Showroom Description</label>
                    <textarea rows="3" required placeholder="Describe vehicle's premium specs, Abuja duty papers clearance, faults, details..." value={newCar.description} onChange={(e) => setNewCar(prev=>({...prev, description: e.target.value}))} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-small">Confirm Showroom Entry</button>
              </form>
            )}

            {/* Edit Vehicle Glassmorphic form */}
            {editingCar && (
              <form className="add-vehicle-form glass-card animate-fade-in mb-24" onSubmit={handleEditCarSubmit}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '24px' }}>
                  <h3 style={{ borderBottom: 'none', marginBottom: 0, paddingBottom: 0, color: 'var(--accent-gold)' }}>Edit Showroom Listing</h3>
                  <button type="button" className="reset-filters-btn" onClick={() => setEditingCar(null)}>Cancel Edit</button>
                </div>
                <div className="form-grid mb-20">
                  <div className="form-group">
                    <label>Vehicle Model Name</label>
                    <input type="text" required placeholder="e.g. Mercedes-Benz C300" value={editingCar.name} onChange={(e) => setEditingCar(prev=>({...prev, name: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Brand Manufacturer</label>
                    <input type="text" required placeholder="e.g. Mercedes" value={editingCar.brand} onChange={(e) => setEditingCar(prev=>({...prev, brand: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Showroom Price (₦)</label>
                    <input type="number" required placeholder="e.g. 45000000" value={editingCar.price} onChange={(e) => setEditingCar(prev=>({...prev, price: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Year of Manufacture</label>
                    <input type="number" required min="2000" max={new Date().getFullYear()+1} value={editingCar.year} onChange={(e) => setEditingCar(prev=>({...prev, year: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Odometer Mileage (km)</label>
                    <input type="number" required placeholder="e.g. 24000" value={editingCar.mileage} onChange={(e) => setEditingCar(prev=>({...prev, mileage: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Mechanical Engine Block</label>
                    <input type="text" required placeholder="e.g. 2.0L Turbo 4-Cylinder" value={editingCar.engine} onChange={(e) => setEditingCar(prev=>({...prev, engine: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Exterior Paint Color</label>
                    <input type="text" required placeholder="e.g. Selenite Grey" value={editingCar.color} onChange={(e) => setEditingCar(prev=>({...prev, color: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Imported Condition</label>
                    <select value={editingCar.condition} onChange={(e) => setEditingCar(prev=>({...prev, condition: e.target.value}))}>
                      <option value="Foreign Used">Foreign Used (Tokunbo)</option>
                      <option value="Nigerian Used">Nigerian Used (Clean Swap)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Body Type</label>
                    <select value={editingCar.bodyType} onChange={(e) => setEditingCar(prev=>({...prev, bodyType: e.target.value}))}>
                      <option value="SUV">SUV (High-ride)</option>
                      <option value="Sedan">Sedan (Sleek Salon)</option>
                      <option value="Pickup">Pickup (Rugged 4x4)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Transmission</label>
                    <select value={editingCar.transmission} onChange={(e) => setEditingCar(prev=>({...prev, transmission: e.target.value}))}>
                      <option value="Automatic">Automatic (Steptronic)</option>
                      <option value="Manual">Manual</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Fuel Type</label>
                    <select value={editingCar.fuelType} onChange={(e) => setEditingCar(prev=>({...prev, fuelType: e.target.value}))}>
                      <option value="Petrol">Petrol (Octane 95)</option>
                      <option value="Diesel">Diesel</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Drivetrain Type</label>
                    <select value={editingCar.drivetrain} onChange={(e) => setEditingCar(prev=>({...prev, drivetrain: e.target.value}))}>
                      <option value="FWD">FWD (Front Wheel Drive)</option>
                      <option value="RWD">RWD (Rear Wheel Drive)</option>
                      <option value="AWD">AWD / 4x4</option>
                    </select>
                  </div>
                  <div className="form-group col-span-2">
                    <label>High-Resolution Catalog Image URL</label>
                    <input type="text" required value={editingCar.images && editingCar.images[0] ? editingCar.images[0] : ''} onChange={(e) => setEditingCar(prev=>{
                      const imgs = [...(prev.images || [])];
                      imgs[0] = e.target.value;
                      return {...prev, images: imgs};
                    })} />
                  </div>
                  <div className="form-group col-span-2">
                    <label>Vehicle Showroom Description</label>
                    <textarea rows="3" required placeholder="Describe vehicle's premium specs, Abuja duty papers clearance, faults, details..." value={editingCar.description} onChange={(e) => setEditingCar(prev=>({...prev, description: e.target.value}))} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-small">Update Showroom Entry</button>
              </form>
            )}

            {/* Catalog Grid List */}
            <div className="admin-catalog-grid">
              {cars.map(car => (
                <div key={car.id} className="admin-car-row glass-card">
                  <img src={car.images[0]} alt={car.name} />
                  
                  <div className="admin-car-info">
                    <h4>{car.name}</h4>
                    <p className="car-specs-row">
                      <span>{car.year}</span> &bull; 
                      <span>{car.condition}</span> &bull; 
                      <span>{car.transmission}</span> &bull;
                      <span className="price-lbl">{formatNaira(car.price)}</span>
                    </p>
                  </div>

                  <div className="admin-car-status">
                    {car.status === 'Available' ? (
                      <span className="status-indicator available">In Stock</span>
                    ) : (
                      <span className="status-indicator sold">Sold Out</span>
                    )}
                  </div>

                  <div className="admin-row-actions">
                    <button 
                      className="btn btn-secondary btn-small"
                      onClick={() => {
                        setEditingCar(car);
                        setShowAddForm(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Edit Specs
                    </button>
                    <button 
                      className={`btn btn-small ${car.status === 'Available' ? 'btn-outline' : 'btn-primary'}`}
                      onClick={() => handleToggleSold(car.id)}
                    >
                      {car.status === 'Available' ? 'Mark Sold' : 'Restock'}
                    </button>
                    <button className="delete-row-btn" onClick={() => handleDeleteCar(car.id)} title="Delete Vehicle">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Client Leads inquiries resolutions */}
        {tab === 'leads' && (
          <div className="leads-tab-content animate-fade-in">
            <h3 className="mb-16">Customer Applications Tracker</h3>
            
            {leads.length === 0 ? (
              <div className="empty-leads glass-card text-center">
                <ClipboardList size={40} className="icon-gold mb-16" />
                <h3>No Client Leads Submitted Yet</h3>
                <p>Forms completed by customers for inspection schedules, swaps, and financing loans populate here.</p>
              </div>
            ) : (
              <div className="leads-grid-list">
                {leads.map(lead => (
                  <div key={lead.id} className={`lead-card glass-card ${lead.status === 'Resolved' ? 'resolved' : ''}`}>
                    <div className="lead-header">
                      <div className="lead-meta">
                        <span className={`badge ${
                          lead.type === 'inspect' ? 'badge-gold' :
                          lead.type === 'finance' ? 'badge-info' :
                          lead.type === 'trade' ? 'badge-success' : 'badge-gold'
                        }`}>
                          {lead.type.toUpperCase()}
                        </span>
                        <span className="lead-date">{lead.date}</span>
                      </div>
                      <div className="lead-status-row">
                        {lead.status === 'Resolved' ? (
                          <span className="text-success-row"><UserCheck size={16} /> Resolved</span>
                        ) : (
                          <button className="btn btn-primary btn-small py-4 px-12" onClick={() => handleResolveLead(lead.id)}>
                            <Check size={14} /> Resolve Lead
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="lead-body">
                      <h4>{lead.name}</h4>
                      <p className="lead-contact">Phone: <strong>{lead.phone}</strong> &bull; Email: <strong>{lead.email}</strong></p>
                      
                      <div className="lead-details-block">
                        <span className="block-label">Target Vehicle</span>
                        <p><strong>{lead.carName}</strong></p>
                      </div>

                      {/* Custom details depending on form */}
                      {lead.type === 'inspect' && (
                        <div className="lead-details-block">
                          <span className="block-label">Schedule details</span>
                          <p>Date: <strong>{lead.inspectDate}</strong> &bull; Time: <strong>{lead.inspectTime === 'morning' ? 'Morning (9-12)' : 'Afternoon (1-5)'}</strong></p>
                        </div>
                      )}

                      {lead.type === 'trade' && (
                        <div className="lead-details-block highlight-block">
                          <span className="block-label">Trade-in vehicle</span>
                          <p>
                            <strong>{lead.tradeYear} {lead.tradeMake} {lead.tradeModel}</strong><br />
                            Mileage: {Number(lead.tradeMileage).toLocaleString()} km &bull; Condition: {lead.tradeCondition}
                          </p>
                        </div>
                      )}

                      {lead.type === 'finance' && (
                        <div className="lead-details-block highlight-block">
                          <span className="block-label">Financing parameters</span>
                          <p>Down Payment: <strong>{lead.financeDownPayment}%</strong> &bull; Loan Term: <strong>{lead.financeDuration} Months</strong></p>
                        </div>
                      )}

                      {lead.message && (
                        <div className="lead-details-block">
                          <span className="block-label">Additional notes</span>
                          <p className="note-text">"{lead.message}"</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .admin-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30px;
          background: var(--bg-secondary);
          margin-bottom: 30px;
        }
        @media (max-width: 600px) {
          .admin-header-row {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }
        }
        .admin-title h2 {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-top: 4px;
        }

        .header-actions {
          display: flex;
          gap: 12px;
        }

        /* Tabs console */
        .console-tabs-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        @media (max-width: 600px) {
          .console-tabs-row {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }

        .tab-btn {
          padding: 16px 20px;
          background: var(--bg-secondary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.05rem;
          transition: all var(--transition-fast);
        }
        .tab-btn:hover {
          border-color: var(--accent-gold-border);
        }
        .tab-btn.active {
          border-color: var(--accent-gold);
          background: var(--accent-gold-light);
          color: var(--accent-gold);
        }

        .content-action-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .content-action-header h3 {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 700;
        }

        /* Add vehicle form */
        .add-vehicle-form {
          padding: 30px;
          background: var(--bg-secondary);
        }
        .add-vehicle-form h3 {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 10px;
          color: var(--accent-gold);
        }

        /* Catalog grid lists */
        .admin-catalog-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .admin-car-row {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 16px 24px;
          background: var(--bg-secondary);
        }
        @media (max-width: 768px) {
          .admin-car-row {
            flex-direction: column;
            text-align: center;
            padding: 24px;
          }
        }
        .admin-car-row img {
          width: 90px;
          height: 65px;
          object-fit: cover;
          border-radius: var(--border-radius-md);
        }

        .admin-car-info {
          flex-grow: 1;
        }
        .admin-car-info h4 {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 4px;
        }
        .car-specs-row {
          font-size: 0.85rem;
          color: var(--text-muted);
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .car-specs-row {
            justify-content: center;
          }
        }
        .price-lbl {
          color: var(--accent-gold);
          font-weight: 700;
        }

        .status-indicator {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: var(--border-radius-full);
        }
        .status-indicator.available {
          background: rgba(16, 185, 129, 0.1);
          color: var(--success);
        }
        .status-indicator.sold {
          background: rgba(239, 68, 68, 0.1);
          color: var(--danger);
        }

        .admin-row-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .delete-row-btn {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .delete-row-btn:hover {
          color: var(--danger);
        }

        /* Leads dashboard */
        .empty-leads {
          padding: 60px 40px;
          background: var(--bg-secondary);
        }

        .leads-grid-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        @media (max-width: 900px) {
          .leads-grid-list {
            grid-template-columns: 1fr;
          }
        }

        .lead-card {
          padding: 24px;
          background: var(--bg-secondary);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .lead-card.resolved {
          opacity: 0.75;
          border-color: var(--border-color);
        }

        .lead-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 12px;
        }
        
        .lead-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .lead-date {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .text-success-row {
          color: var(--success);
          font-size: 0.9rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .lead-body h4 {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .lead-contact {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }

        .lead-details-block {
          padding: 12px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-md);
          margin-bottom: 12px;
          font-size: 0.85rem;
        }
        .block-label {
          font-size: 0.65rem;
          text-transform: uppercase;
          color: var(--accent-gold);
          font-weight: 700;
          display: block;
          margin-bottom: 4px;
        }

        .highlight-block {
          background: rgba(197, 168, 128, 0.03);
          border-color: var(--accent-gold-border);
        }

        .note-text {
          font-style: italic;
          color: var(--text-secondary);
        }

        .mb-24 { margin-bottom: 24px; }
      `}</style>
    </div>
  );
}