// src/App.tsx - FINAL VERSION with proper page routing
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import CafeMap from './components/CafeMap';
import FilterPanel from './components/FilterPanel';
import AddCafePage from './components/AddCafePage';
import OnboardingModal from './components/OnboardingModal';
import { FilterOptions } from './types';
import { Coffee, Search, Menu, X, Plus, Home, MapPin, ArrowLeft } from 'lucide-react';

// Main Layout Component untuk halaman utama
const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return localStorage.getItem('hasSeenOnboarding') !== 'true';
  });
  const [filters, setFilters] = useState<FilterOptions>({
    hasWifi: false,
    outdoorSeating: false,
    open24h: false,
    liveMusic: false,
    venueRental: false,
    suitableFor: [],
    vehicleAccess: []
  });


  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const handleAddCafe = () => {
    navigate('/add-cafe');
  };

  const handleCloseOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem('hasSeenOnboarding', 'true');
  };

  // Jika di halaman Add Cafe, tampilkan layout yang berbeda
  if (location.pathname === '/add-cafe') {
    return <AddCafePage onBack={() => navigate('/')} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo & Brand */}
            <div className="flex items-center">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden mr-4 p-2 rounded-lg hover:bg-gray-100"
                aria-label="Toggle mobile menu"
              >
                {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
              </button>

              <Link to="/" className="flex items-center">
                <Coffee className="text-cafe-brown mr-3" size={32} />
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    Jakarta Cafe Finder
                  </h1>
                  <p className="text-gray-600 text-sm hidden md:block">
                    Temukan kafe terbaik di Jakarta dengan fasilitas lengkap
                  </p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation & Search */}
            <div className="hidden lg:flex items-center space-x-4 flex-1 max-w-2xl mx-8">
              {/* Search Bar */}
              <div className="flex-1">
                <form onSubmit={handleSearch} className="relative">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari kafe di Jakarta..."
                      className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={handleClearSearch}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label="Clear search"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Add Cafe Button - Primary */}
              <button
                onClick={handleAddCafe}
                className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium flex items-center"
              >
                <Plus size={20} className="mr-2" />
                Tambah Cafe
              </button>

              {/* Filter Toggle Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2 rounded-xl transition-colors font-medium flex items-center ${showFilters
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                <MapPin size={20} className="mr-2" />
                {showFilters ? 'Sembunyikan Filter' : 'Tampilkan Filter'}
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="lg:hidden flex items-center space-x-3">
              <button
                onClick={handleAddCafe}
                className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
                aria-label="Add cafe"
              >
                <Plus size={24} />
              </button>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-lg transition-colors ${showFilters ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'
                  }`}
                aria-label="Toggle filters"
              >
                <Search size={24} />
              </button>
            </div>
          </div>

          {/* Mobile Menu & Search */}
          <div className={`lg:hidden pb-4 transition-all duration-300 ${showMobileMenu || showFilters ? 'block' : 'hidden'
            }`}>
            {/* Mobile Navigation */}
            <div className="flex space-x-4 mb-4">
              <Link
                to="/"
                className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                onClick={() => setShowMobileMenu(false)}
              >
                <Home size={18} className="mr-2" />
                <span className="font-medium">Home</span>
              </Link>
              <button
                onClick={() => {
                  handleAddCafe();
                  setShowMobileMenu(false);
                }}
                className="flex-1 flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
              >
                <Plus size={18} className="mr-2" />
                <span className="font-medium">Tambah Cafe</span>
              </button>
            </div>

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative mb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kafe..."
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Filter Panel - Desktop */}
        {showFilters && (
          <div className="hidden lg:block w-80 border-r border-gray-200 overflow-y-auto bg-white">
            <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Filter Kafe</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <FilterPanel filters={filters} onFilterChange={setFilters} />

            {/* Add Cafe Call-to-Action in Sidebar */}
            <div className="p-4 border-t border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
              <h3 className="font-semibold text-gray-700 mb-3">Tambah Cafe Baru</h3>
              <p className="text-sm text-gray-600 mb-4">
                Punya rekomendasi cafe menarik? Tambahkan cafe baru ke database kami!
              </p>
              <button
                onClick={handleAddCafe}
                className="w-full py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <Plus size={20} className="mr-2" />
                Tambah Cafe Baru
              </button>
            </div>
          </div>
        )}

        {/* Filter Panel - Mobile (Overlay) */}
        {showFilters && (
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex">
            <div className="w-4/5 max-w-sm bg-white h-full overflow-y-auto animate-slide-up">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
                <h2 className="text-xl font-bold text-gray-800">Filter Kafe</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Close filters"
                >
                  <X size={24} />
                </button>
              </div>
              <FilterPanel filters={filters} onFilterChange={setFilters} />

              {/* Add Cafe Button in Mobile Filter */}
              <div className="p-4 border-t border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
                <button
                  onClick={() => {
                    handleAddCafe();
                    setShowFilters(false);
                  }}
                  className="w-full py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
                >
                  <Plus size={20} className="mr-2" />
                  Tambah Cafe Baru
                </button>
              </div>

              {/* Close button at bottom for mobile */}
              <div className="p-4 border-t border-gray-200 sticky bottom-0 bg-white">
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  Terapkan Filter
                </button>
              </div>
            </div>
            <div
              className="flex-1"
              onClick={() => setShowFilters(false)}
              aria-label="Close overlay"
            ></div>
          </div>
        )}

        {/* Map Content */}
        <div className="flex-1 relative">
          <CafeMap
            searchQuery={searchQuery}
            filters={{
              hasWifi: filters.hasWifi,
              outdoorSeating: filters.outdoorSeating,
              open24h: filters.open24h,
              suitableFor: filters.suitableFor
            }}
          />

          {/* Mobile Filter Button - Floating */}
          <button
            onClick={() => setShowFilters(true)}
            className={`lg:hidden absolute top-4 left-4 z-30 px-4 py-3 rounded-xl shadow-lg flex items-center transition-all ${showFilters
              ? 'opacity-0 pointer-events-none'
              : 'bg-white hover:bg-gray-50 animate-fade-in'
              }`}
          >
            <Search size={20} className="mr-2" />
            <span className="font-medium">Filter & Cari</span>
            {Object.values(filters).some(val =>
              Array.isArray(val) ? val.length > 0 : val === true
            ) && (
                <span className="ml-2 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
          </button>

          {/* Active Filters Indicator */}
          {Object.values(filters).some(val =>
            Array.isArray(val) ? val.length > 0 : val === true
          ) && !showFilters && (
              <div className="lg:hidden absolute top-20 left-4 z-30 bg-white rounded-xl shadow-lg p-3 max-w-xs animate-fade-in">
                <p className="text-sm text-gray-700">
                  Filter aktif: {
                    [
                      filters.hasWifi && 'WiFi',
                      filters.outdoorSeating && 'Outdoor',
                      filters.open24h && '24 Jam',
                      filters.suitableFor.length > 0 && `Cocok untuk (${filters.suitableFor.length})`,
                      filters.vehicleAccess.length > 0 && `Kendaraan (${filters.vehicleAccess.length})`
                    ].filter(Boolean).join(', ')
                  }
                </p>
              </div>
            )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center mb-4">
                <Coffee className="text-yellow-400 mr-3" size={28} />
                <h2 className="text-xl font-bold">Jakarta Cafe Finder</h2>
              </div>
              <p className="text-gray-300 text-sm mb-4">
                Platform untuk menemukan dan menambahkan kafe terbaik di Jakarta.
                Data diambil dari API REST yang dapat disesuaikan.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Navigasi</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/add-cafe" className="text-gray-400 hover:text-white text-sm transition-colors">
                    Tambah Cafe
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => setShowFilters(true)}
                    className="text-gray-400 hover:text-white text-sm transition-colors text-left"
                  >
                    Filter Kafe
                  </button>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Menu Cepat</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setFilters({ ...filters, hasWifi: true })}
                    className="text-gray-400 hover:text-white text-sm transition-colors text-left"
                  >
                    Cafe dengan WiFi
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setFilters({ ...filters, open24h: true })}
                    className="text-gray-400 hover:text-white text-sm transition-colors text-left"
                  >
                    Cafe Buka 24 Jam
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & API Info */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Tentang Sistem</h3>
              <p className="text-gray-300 text-sm mb-4">
                Frontend: React + TypeScript | Backend: Node.js + Express
              </p>
              <div className="text-gray-400 text-sm space-y-1">
                <p>⚡ Fitur: Peta Interaktif</p>
                <p className="mt-2">Made with ❤️ in Jakarta</p>
              </div>
            </div>
          </div>

          {/* API Status & Credits */}
          <div className="border-t border-gray-700 mt-8 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <p className="text-gray-500 text-sm">
                  &copy; {new Date().getFullYear()} Jakarta Cafe Finder.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Styles */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 0;
        }
        
        .custom-popup .leaflet-popup-content {
          margin: 0;
        }
        
        .cafe-marker {
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
        }
      `}</style>
      {/* Onboarding Modal */}
      {showOnboarding && (
        <OnboardingModal
          filters={filters}
          onFilterChange={setFilters}
          onClose={handleCloseOnboarding}
        />
      )}
    </div>
  );
};


const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </Router>
  );
};

export default App;