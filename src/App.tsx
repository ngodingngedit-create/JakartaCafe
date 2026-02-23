// src/App.tsx - FINAL VERSION with proper page routing
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import CafeMap from './components/CafeMap';
import FilterPanel from './components/FilterPanel';
import AddCafePage from './components/AddCafePage';
import OnboardingModal from './components/OnboardingModal';
import ProfilePage from './components/ProfilePage';
import { FilterOptions } from './types';
import { Coffee, Search, Menu, X, Plus, Home, MapPin, ArrowLeft, Filter, User } from 'lucide-react';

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
  const [activeQuickFilter, setActiveQuickFilter] = useState<string[]>([]);

  const handleQuickFilterClick = (filter: string) => {
    setActiveQuickFilter(prev => {
      if (prev.includes(filter)) {
        return prev.filter(f => f !== filter);
      } else {
        return [...prev, filter];
      }
    });
  };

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
    <div className="h-screen flex flex-col overflow-hidden bg-white">
      {/* Modern Header */}
      {/* Double-Deck Header */}
      <header className="bg-white z-40 flex-shrink-0 shadow-sm">
        {/* Top Row: Logo, Search, Icons */}
        <div className="border-b border-gray-100">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-8">
            {/* Logo */}
            <Link to="/" className="flex items-center group flex-shrink-0">
              <div className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 text-white p-1.5 rounded-lg mr-2 shadow-sm group-hover:shadow-md transition-all">
                <Coffee size={20} />
              </div>
              <span className="font-extrabold text-xl text-gray-900 tracking-tight">Jakarta Cafe</span>
            </Link>

            {/* Centered Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl">
              <form onSubmit={handleSearch} className="w-full relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Seach..."
                  className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-full text-sm focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                />
              </form>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <button
                onClick={() => navigate('/profile')}
                className="p-2 text-gray-400 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100"
              >
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300 overflow-hidden">
                  <span className="text-gray-500"><User size={20} /></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Row: Navigation Links */}
        <div className="container mx-auto px-4 h-14 flex items-center gap-8 overflow-x-auto no-scrollbar">
          {/* Filter Toggle - Elegant Pill */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm border ${showFilters
              ? 'bg-slate-800 text-white border-slate-800 shadow-slate-200 hover:bg-slate-900'
              : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
          >
            <Filter size={16} />
            <span>Filter & Kategori</span>
            {Object.values(filters).some(val => Array.isArray(val) ? val.length > 0 : val === true) && (
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full ml-0.5" />
            )}
          </button>

          <div className="flex items-center gap-3">
            {['Trending', 'Terbaru', 'Paling Hits', 'Hidden Gem'].map((item) => (
              <button
                key={item}
                onClick={() => handleQuickFilterClick(item)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border ${activeQuickFilter.includes(item)
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm'
                  : 'bg-transparent text-gray-500 border-transparent hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex-1"></div>

          {/* Add Cafe - Premium Action */}
          <button
            onClick={handleAddCafe}
            className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-full text-sm font-semibold hover:bg-emerald-700 active:scale-95 transition-all shadow-lg shadow-emerald-100 hover:shadow-emerald-200"
          >
            <Plus size={18} />
            <span>Tambah Kafe</span>
          </button>
        </div>

        {/* Mobile Search (Row 3 for mobile only) */}
        <div className="md:hidden px-4 pb-3 border-t border-gray-50 pt-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg text-sm"
            />
          </form>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="absolute top-[120px] left-0 right-0 bg-white shadow-xl border-t border-gray-100 z-50 p-4 flex flex-col gap-2 animate-fade-in md:hidden">
          <button
            onClick={() => {
              navigate('/');
              setShowMobileMenu(false);
            }}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium"
          >
            <Home size={20} />
            Home
          </button>
          <button
            onClick={() => {
              handleAddCafe();
              setShowMobileMenu(false);
            }}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 text-green-700 font-medium"
          >
            <Plus size={20} />
            Tambah Kafe Baru
          </button>
        </div>
      )}

      {/* Main Layout Area */}
      <main className="flex-1 flex overflow-hidden relative">

        {/* Sidebar - Filter Panel */}
        <div className={`
          absolute inset-y-0 left-0 z-30 w-full sm:w-[380px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-r border-gray-100 flex flex-col h-full
          ${showFilters ? 'translate-x-0' : '-translate-x-full'}
          lg:relative lg:transform-none lg:transition-all
          ${showFilters ? 'lg:w-[340px] lg:opacity-100' : 'lg:w-0 lg:opacity-0 lg:overflow-hidden'}
        `}>
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Filter size={18} className="text-blue-500" />
              Filter Pencarian
            </h2>
            <button
              onClick={() => setShowFilters(false)}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* Reuse existing FilterPanel logic but verify it fits well */}
            <FilterPanel filters={filters} onFilterChange={setFilters} />
          </div>

          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <button
              onClick={() => setFilters({
                hasWifi: false,
                outdoorSeating: false,
                open24h: false,
                liveMusic: false,
                venueRental: false,
                suitableFor: [],
                vehicleAccess: []
              })}
              className="w-full py-2.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              Reset Semua Filter
            </button>
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 relative h-full w-full bg-gray-100 transition-all duration-300">
          <CafeMap
            searchQuery={searchQuery}
            filters={{
              hasWifi: filters.hasWifi,
              outdoorSeating: filters.outdoorSeating,
              open24h: filters.open24h,
              suitableFor: filters.suitableFor
            }}
          />

          {/* Floating Filter Button (Mobile/Tablet only when closed) */}
          {!showFilters && (
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-full shadow-xl z-[400] flex items-center gap-2 font-medium hover:scale-105 transition-transform"
            >
              <Filter size={18} />
              Filter Map
            </button>
          )}

          {/* Active Filters Summary (Floating) */}
          <div className="absolute top-4 left-4 z-[400] max-w-lg hidden sm:flex gap-2 flex-wrap pointer-events-none">
            {/* Only show these pills if they are active */}
            {(filters.hasWifi || filters.outdoorSeating || filters.open24h || filters.liveMusic) && (
              <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-gray-200 text-xs font-medium text-gray-700 flex items-center gap-2 animate-fade-in">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                Filter Aktif
              </div>
            )}
          </div>
        </div>

      </main>

      {/* Global Styles */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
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

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background-color: transparent;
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
        <Route path="/add-cafe" element={<AddCafePage onBack={() => window.history.back()} />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </Router>
  );
};

export default App;