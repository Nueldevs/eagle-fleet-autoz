import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import CarDetails from './pages/CarDetails';
import Services from './pages/Services';
import AIRecommend from './pages/AIRecommend';
import Admin from './pages/Admin';
import CarCompare from './components/CarCompare';
import ContactFormModal from './components/ContactFormModal';
import { initialInventory } from './data/initialInventory';

export default function App() {
  const [cars, setCars] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  
  // Contact Form Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('general'); // 'general', 'inspect', 'finance', 'trade'
  const [selectedCar, setSelectedCar] = useState(null);

  // Initialize Inventory, Wishlist and Theme from Local Storage
  useEffect(() => {
    // 1. Inventory Database
    const savedInventory = localStorage.getItem('dealership_inventory');
    if (savedInventory) {
      setCars(JSON.parse(savedInventory));
    } else {
      setCars(initialInventory);
      localStorage.setItem('dealership_inventory', JSON.stringify(initialInventory));
    }

    // 2. Wishlist
    const savedWishlist = localStorage.getItem('dealership_wishlist');
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }

    // 3. Theme
    const savedTheme = localStorage.getItem('dealership_theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
    }
  }, []);

  // Sync Inventory updates from Admin CRUD
  const syncInventory = (updatedInventory) => {
    setCars(updatedInventory);
    localStorage.setItem('dealership_inventory', JSON.stringify(updatedInventory));
  };

  // Toggle dark/light theme
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('dealership_theme', nextTheme);
    if (nextTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  };

  // Update localStorage when wishlist changes
  const handleWishlistToggle = (carId) => {
    let updated;
    if (wishlist.includes(carId)) {
      updated = wishlist.filter(id => id !== carId);
    } else {
      updated = [...wishlist, carId];
    }
    setWishlist(updated);
    localStorage.setItem('dealership_wishlist', JSON.stringify(updated));
  };

  // Compare List triggers
  const handleCompareToggle = (car) => {
    const exists = compareList.some(c => c.id === car.id);
    if (exists) {
      setCompareList(prev => prev.filter(c => c.id !== car.id));
    } else {
      if (compareList.length >= 2) {
        // Replace the last item to keep maximum of 2
        setCompareList(prev => [prev[0], car]);
      } else {
        setCompareList(prev => [...prev, car]);
      }
    }
    setCompareOpen(true);
  };

  const handleRemoveFromCompare = (carId) => {
    setCompareList(prev => prev.filter(c => c.id !== carId));
  };

  // Contact Modal Handlers
  const triggerContactModal = (type = 'general', car = null) => {
    setModalType(type);
    setSelectedCar(car);
    setModalOpen(true);
  };

  return (
    <Router>
      <Header 
        wishlistCount={wishlist.length} 
        compareCount={compareList.length}
        theme={theme}
        toggleTheme={toggleTheme}
        triggerContactModal={triggerContactModal}
      />
      <main style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home cars={cars} wishlist={wishlist} onWishlistToggle={handleWishlistToggle} onCompareToggle={handleCompareToggle} triggerModal={triggerContactModal} />} />
          <Route path="/inventory" element={<Inventory cars={cars} wishlist={wishlist} onWishlistToggle={handleWishlistToggle} onCompareToggle={handleCompareToggle} />} />
          <Route path="/car/:id" element={<CarDetails cars={cars} wishlist={wishlist} onWishlistToggle={handleWishlistToggle} onCompareToggle={handleCompareToggle} triggerModal={triggerContactModal} />} />
          <Route path="/services" element={<Services triggerModal={triggerContactModal} />} />
          <Route path="/recommend" element={<AIRecommend cars={cars} />} />
          <Route path="/admin" element={<Admin cars={cars} syncInventory={syncInventory} />} />
        </Routes>
      </main>
      <Footer />

      {/* Floating comparison drawer */}
      {compareList.length > 0 && (
        <CarCompare 
          compareList={compareList} 
          onRemove={handleRemoveFromCompare}
          onClear={() => setCompareList([])}
          isOpen={compareOpen}
          setIsOpen={setCompareOpen}
        />
      )}

      {/* Reusable glassmorphic dynamic contact modal */}
      {modalOpen && (
        <ContactFormModal 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)} 
          type={modalType} 
          car={selectedCar} 
        />
      )}
    </Router>
  );
}