// src/components/FilterPanel.tsx
import React from 'react';
import { FilterOptions } from '../types';
import {
  Wifi,
  Sun,
  Clock,
  Music,
  Coffee,
  Car,
  GraduationCap,
  School,
  Briefcase,
  Filter
} from 'lucide-react';

interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange }) => {
  const handleToggle = (key: keyof FilterOptions) => {
    if (typeof filters[key] === 'boolean') {
      onFilterChange({
        ...filters,
        [key]: !filters[key]
      });
    }
  };

  const handleMultiSelect = (key: 'suitableFor' | 'vehicleAccess', value: string) => {
    const current = filters[key];
    const newValues = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    
    onFilterChange({
      ...filters,
      [key]: newValues
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-full overflow-y-auto">
      <div className="flex items-center mb-8">
        <Filter className="mr-3 text-blue-600" size={24} />
        <h2 className="text-xl font-bold text-gray-800">Filter Kafe</h2>
      </div>

      {/* Fasilitas */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-700 mb-4">Fasilitas</h3>
        <div className="space-y-3">
          {[
            { key: 'hasWifi', label: 'Ada WiFi', icon: Wifi, color: 'text-green-600' },
            { key: 'outdoorSeating', label: 'Tempat Outdoor', icon: Sun, color: 'text-yellow-600' },
            { key: 'open24h', label: 'Buka 24 Jam', icon: Clock, color: 'text-blue-600' },
            { key: 'liveMusic', label: 'Live Music', icon: Music, color: 'text-purple-600' },
            { key: 'venueRental', label: 'Sewa Tempat', icon: Coffee, color: 'text-red-600' },
          ].map((item) => (
            <label key={item.key} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <input
                type="checkbox"
                checked={filters[item.key as keyof FilterOptions] as boolean}
                onChange={() => handleToggle(item.key as keyof FilterOptions)}
                className="hidden"
              />
              <div className={`w-6 h-6 border-2 rounded mr-3 flex items-center justify-center transition-colors ${
                filters[item.key as keyof FilterOptions] 
                  ? 'bg-blue-600 border-blue-600' 
                  : 'border-gray-300'
              }`}>
                {filters[item.key as keyof FilterOptions] && (
                  <span className="text-white text-sm">✓</span>
                )}
              </div>
              <item.icon className={`mr-3 ${item.color}`} size={20} />
              <span className="text-gray-700">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Cocok Untuk */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-700 mb-4">Cocok Untuk</h3>
        <div className="space-y-2">
          {[
            { value: 'mahasiswa', label: 'Mahasiswa', icon: GraduationCap },
            { value: 'pelajar', label: 'Pelajar', icon: School },
            { value: 'pekerja', label: 'Pekerja', icon: Briefcase },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => handleMultiSelect('suitableFor', item.value)}
              className={`flex items-center w-full px-4 py-3 rounded-xl transition-all ${
                filters.suitableFor.includes(item.value)
                  ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
              }`}
            >
              <item.icon className="mr-3" size={20} />
              <span className="flex-1 text-left">{item.label}</span>
              {filters.suitableFor.includes(item.value) && (
                <span className="text-blue-600 font-bold">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Akses Kendaraan */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-700 mb-4">Akses Kendaraan</h3>
        <div className="space-y-2">
          {[
            { value: 'roda2', label: 'Roda 2 (Motor)' },
            { value: 'roda4', label: 'Roda 4 (Mobil)' },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => handleMultiSelect('vehicleAccess', item.value)}
              className={`flex items-center w-full px-4 py-3 rounded-xl transition-all ${
                filters.vehicleAccess.includes(item.value)
                  ? 'bg-green-100 text-green-700 border-2 border-green-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
              }`}
            >
              <Car className="mr-3" size={20} />
              <span className="flex-1 text-left">{item.label}</span>
              {filters.vehicleAccess.includes(item.value) && (
                <span className="text-green-600 font-bold">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => onFilterChange({
          hasWifi: false,
          outdoorSeating: false,
          open24h: false,
          liveMusic: false,
          venueRental: false,
          suitableFor: [],
          vehicleAccess: []
        })}
        className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors border-2 border-transparent hover:border-gray-300"
      >
        Reset Semua Filter
      </button>
    </div>
  );
};

export default FilterPanel;