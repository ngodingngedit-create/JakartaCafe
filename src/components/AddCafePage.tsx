// src/components/AddCafePage.tsx - FULL WIDTH DESKTOP VERSION
import React, { useState } from 'react';
import { ArrowLeft, Save, MapPin, Wifi, Sun, Clock, Music, Coffee, Car, Phone, Instagram, Star, Users, Globe, Navigation } from 'lucide-react';
import { cafeApi } from '../services/api';
import { Cafe } from '../types';

interface AddCafePageProps {
  onBack: () => void;
}

const AddCafePage: React.FC<AddCafePageProps> = ({ onBack }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<Omit<Cafe, 'id'>>({
    name: '',
    address: '',
    latitude: -6.2088,
    longitude: 106.8456,
    description: '',
    has_wifi: false,
    outdoor_seating: false,
    open_24h: false,
    suitable_for: [],
    venue_rental: false,
    live_music: false,
    vehicle_access: [],
    contact: '',
    instagram: '',
    rating: 0,
    total_reviews: 0
  });

  const ratingValue = formData.rating || 0;
  const totalReviewsValue = formData.total_reviews || 0;


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'latitude' || name === 'longitude' || name === 'rating' || name === 'total_reviews') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleMultiSelect = (field: 'suitable_for' | 'vehicle_access', value: string) => {
    setFormData(prev => {
      const current = prev[field];
      const newValues = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [field]: newValues };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validasi data
      if (!formData.name.trim()) {
        throw new Error('Nama cafe harus diisi');
      }
      if (!formData.address.trim()) {
        throw new Error('Alamat harus diisi');
      }

      // Kirim ke API
      await cafeApi.addCafe(formData);

      setSuccess(true);
      setTimeout(() => {
        onBack();
      }, 2000);

    } catch (err: any) {
      setError(err.message || 'Gagal menambahkan cafe. Pastikan server API berjalan di http://localhost:3001');
      console.error('Error adding cafe:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      address: '',
      latitude: -6.2088,
      longitude: 106.8456,
      description: '',
      has_wifi: false,
      outdoor_seating: false,
      open_24h: false,
      suitable_for: [],
      venue_rental: false,
      live_music: false,
      vehicle_access: [],
      contact: '',
      instagram: '',
      rating: 0,
      total_reviews: 0
    });
    setError(null);
    setSuccess(false);
  };

  const handleQuickLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            latitude: parseFloat(position.coords.latitude.toFixed(6)),
            longitude: parseFloat(position.coords.longitude.toFixed(6))
          }));
        },
        (error) => {
          alert('Tidak dapat mengambil lokasi: ' + error.message);
        }
      );
    } else {
      alert('Browser tidak mendukung geolocation');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fade-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Cafe Berhasil Ditambahkan! 🎉</h2>
          <p className="text-gray-600 mb-6">
            Cafe "{formData.name}" telah berhasil ditambahkan ke database.
          </p>
          <div className="space-y-3">
            <button
              onClick={onBack}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Kembali ke Peta
            </button>
            <button
              onClick={handleReset}
              className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              Tambah Cafe Lain
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center mb-4 lg:mb-0">
              <button
                onClick={onBack}
                className="mr-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft size={24} />
              </button>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Tambah Cafe Baru</h1>
                <p className="text-gray-600 text-sm lg:text-base">Form lengkap untuk menambahkan cafe baru ke database sistem</p>
              </div>
            </div>


          </div>
        </div>
      </div>

      {/* Main Form Container - CENTERED */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-600 to-green-600 p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">📝 Form Tambah Cafe</h2>
                <p className="text-blue-100">Semua field akan dikirim ke API backend untuk diproses</p>
              </div>
              <div className="mt-4 lg:mt-0">
                <button
                  type="button"
                  onClick={handleQuickLocation}
                  className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors flex items-center"
                >
                  <Navigation size={18} className="mr-2" />
                  Gunakan Lokasi Saya
                </button>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                      !
                    </div>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-red-800">Error</h3>
                    <p className="text-red-700 text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Grid Container untuk Full Width Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Basic Info & Facilities */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Section 1: Basic Information */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                      <MapPin className="mr-3 text-blue-600" size={24} />
                      Informasi Dasar Cafe
                    </h3>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Cafe *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                          placeholder="Contoh: Kopi Kenangan - Sudirman"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Alamat Lengkap *
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                          placeholder="Contoh: Jl. Sudirman No. 123, Jakarta Pusat"
                        />
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Deskripsi Cafe (Opsional)
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                        placeholder="Ceritakan tentang cafe ini, suasana, menu spesial, dll..."
                      />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                          <Globe size={16} className="mr-2" />
                          Latitude
                        </label>
                        <input
                          type="number"
                          step="any"
                          name="latitude"
                          value={formData.latitude}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                          placeholder="-6.2088"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                          <Globe size={16} className="mr-2" />
                          Longitude
                        </label>
                        <input
                          type="number"
                          step="any"
                          name="longitude"
                          value={formData.longitude}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                          placeholder="106.8456"
                        />
                      </div>

                      <div className="flex items-end">
                        <button
                          type="button"
                          onClick={handleQuickLocation}
                          className="w-full px-4 py-3 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors flex items-center justify-center"
                        >
                          <Navigation size={18} className="mr-2" />
                          Lokasi Saya
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Facilities */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                      <Wifi className="mr-3 text-green-600" size={24} />
                      Fasilitas & Amenitas
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                      {[
                        { name: 'has_wifi', label: 'WiFi Gratis', icon: Wifi, color: 'bg-green-100 text-green-800 border-green-200' },
                        { name: 'outdoor_seating', label: 'Area Outdoor', icon: Sun, color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
                        { name: 'open_24h', label: 'Buka 24 Jam', icon: Clock, color: 'bg-blue-100 text-blue-800 border-blue-200' },
                        { name: 'live_music', label: 'Live Music', icon: Music, color: 'bg-purple-100 text-purple-800 border-purple-200' },
                        { name: 'venue_rental', label: 'Sewa Tempat', icon: Coffee, color: 'bg-red-100 text-red-800 border-red-200' },
                      ].map((item) => (
                        <label key={item.name} className={`flex flex-col items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${formData[item.name as keyof typeof formData] ? `${item.color} border-2 border-opacity-100` : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'}`}>
                          <input
                            type="checkbox"
                            name={item.name}
                            checked={formData[item.name as keyof typeof formData] as boolean}
                            onChange={handleInputChange}
                            className="hidden"
                          />
                          <item.icon className={`h-10 w-10 mb-3 ${formData[item.name as keyof typeof formData] ? 'opacity-100' : 'opacity-60'}`} />
                          <span className="text-sm font-medium text-center">{item.label}</span>
                          {formData[item.name as keyof typeof formData] && (
                            <div className="mt-3 w-4 h-4 bg-blue-600 rounded-full"></div>
                          )}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Section 3: Suitable For & Vehicle Access */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Suitable For */}
                    <div className="bg-gray-50 rounded-2xl p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-6">
                        🎯 Cocok Untuk
                      </h3>

                      <div className="space-y-3">
                        {[
                          { value: 'mahasiswa', label: 'Mahasiswa', emoji: '🎓', desc: 'Area belajar yang nyaman' },
                          { value: 'pelajar', label: 'Pelajar', emoji: '📚', desc: 'Tempat mengerjakan tugas' },
                          { value: 'pekerja', label: 'Pekerja', emoji: '💼', desc: 'Meeting atau kerja remote' },
                        ].map((item) => (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => handleMultiSelect('suitable_for', item.value)}
                            className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left ${formData.suitable_for.includes(item.value)
                              ? 'bg-blue-50 border-2 border-blue-300'
                              : 'bg-white border-2 border-gray-200 hover:border-blue-300'
                              }`}
                          >
                            <div className="flex items-center">
                              <span className="text-2xl mr-4">{item.emoji}</span>
                              <div>
                                <div className="font-medium text-gray-800">{item.label}</div>
                                <div className="text-sm text-gray-600">{item.desc}</div>
                              </div>
                            </div>
                            {formData.suitable_for.includes(item.value) && (
                              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center">
                                ✓
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Vehicle Access */}
                    <div className="bg-gray-50 rounded-2xl p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                        <Car className="mr-3" size={24} />
                        Akses Kendaraan
                      </h3>

                      <div className="space-y-3">
                        {[
                          { value: 'roda2', label: 'Motor (Roda 2)', emoji: '🏍️', desc: 'Parkir motor tersedia' },
                          { value: 'roda4', label: 'Mobil (Roda 4)', emoji: '🚗', desc: 'Parkir mobil tersedia' },
                        ].map((item) => (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => handleMultiSelect('vehicle_access', item.value)}
                            className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left ${formData.vehicle_access.includes(item.value)
                              ? 'bg-green-50 border-2 border-green-300'
                              : 'bg-white border-2 border-gray-200 hover:border-green-300'
                              }`}
                          >
                            <div className="flex items-center">
                              <span className="text-2xl mr-4">{item.emoji}</span>
                              <div>
                                <div className="font-medium text-gray-800">{item.label}</div>
                                <div className="text-sm text-gray-600">{item.desc}</div>
                              </div>
                            </div>
                            {formData.vehicle_access.includes(item.value) && (
                              <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center">
                                ✓
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Contact, Rating & Actions */}
                <div className="space-y-6">
                  {/* Contact Info */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                      <Phone className="mr-3 text-blue-600" size={24} />
                      Kontak & Sosial Media
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nomor Telepon
                        </label>
                        <input
                          type="text"
                          name="contact"
                          value={formData.contact}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                          placeholder="021-1234567 atau 08123456789"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                          <Instagram size={18} className="mr-2" />
                          Instagram
                        </label>
                        <input
                          type="text"
                          name="instagram"
                          value={formData.instagram}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                          placeholder="@username (tanpa @)"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Rating & Reviews */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                      <Star className="mr-3 text-yellow-600" size={24} />
                      Rating & Ulasan
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Rating (0 - 5)
                        </label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="range"
                            min="0"
                            max="5"
                            step="0.1"
                            name="rating"
                            value={ratingValue}
                            onChange={handleInputChange}
                            className="flex-1"
                          />
                          <span className="w-16 text-center font-bold text-lg bg-blue-100 text-blue-800 py-1 px-3 rounded-lg">
                            {ratingValue.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                          <span>0</span>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                          <Users size={18} className="mr-2" />
                          Total Ulasan
                        </label>
                        <input
                          type="number"
                          min="0"
                          name="total_reviews"
                          value={totalReviewsValue}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                          placeholder="Jumlah ulasan"
                        />
                      </div>

                    </div>
                  </div>

                  {/* Preview Card */}
                  <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border-2 border-blue-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">👁️ Preview Cafe</h3>
                    <div className="space-y-4">
                      {formData.name ? (
                        <>
                          <div className="bg-white p-4 rounded-xl">
                            <h4 className="font-bold text-lg text-gray-800 truncate">{formData.name}</h4>
                            <p className="text-sm text-gray-600 mt-1 truncate">{formData.address}</p>

                            {formData.description && (
                              <p className="text-sm text-gray-700 mt-3 line-clamp-2">
                                {formData.description}
                              </p>
                            )}

                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.has_wifi && (
                                <span className="inline-flex items-center bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                                  <Wifi size={10} className="mr-1" /> WiFi
                                </span>
                              )}
                              {formData.outdoor_seating && (
                                <span className="inline-flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                                  <Sun size={10} className="mr-1" /> Outdoor
                                </span>
                              )}
                              {formData.open_24h && (
                                <span className="inline-flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                  <Clock size={10} className="mr-1" /> 24 Jam
                                </span>
                              )}
                            </div>

                            {ratingValue > 0 && (
                              <div className="flex items-center mt-3">
                                <Star className="text-yellow-500 mr-1" size={16} />
                                <span className="font-bold text-gray-800">{ratingValue.toFixed(1)}</span>
                                <span className="text-gray-500 text-sm ml-2">
                                  ({formData.total_reviews} ulasan)
                                </span>
                              </div>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="bg-white/50 p-6 rounded-xl text-center">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Coffee className="text-gray-400" size={24} />
                          </div>
                          <p className="text-gray-500 text-sm">Isi form untuk melihat preview...</p>
                        </div>
                      )}
                    </div>
                  </div>


                </div>
              </div>

              {/* Action Buttons - Full Width Footer */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
                  <div>
                    <h4 className="font-bold text-gray-800 mb-2">Form Status</h4>
                    <div className="flex items-center space-x-4">

                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-2 ${formData.name && formData.address ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                        <span className="text-sm text-gray-600">
                          {formData.name && formData.address ? 'Form lengkap' : 'Form belum lengkap'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <button
                      type="button"
                      onClick={onBack}
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center"
                    >
                      <ArrowLeft size={20} className="mr-2" />
                      Kembali ke Peta
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 bg-yellow-50 text-yellow-700 rounded-xl font-medium hover:bg-yellow-100 transition-colors"
                    >
                      Reset Form
                    </button>

                    <button
                      type="submit"
                      disabled={loading || (!formData.name || !formData.address)}
                      className={`px-8 py-3 rounded-xl font-medium transition-colors flex items-center justify-center ${loading || (!formData.name || !formData.address)
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-green-600 to-blue-600 text-white hover:from-green-700 hover:to-blue-700'
                        }`}
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                          Mengirim ke API...
                        </>
                      ) : (
                        <>
                          <Save size={20} className="mr-2" />
                          Simpan Cafe ke Database
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">💡 Tips & Petunjuk</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl">
              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-3">
                1
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Data Wajib</h4>
              <p className="text-sm text-gray-600">Nama dan alamat cafe harus diisi untuk disimpan</p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <div className="w-8 h-8 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-3">
                2
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Koordinat Peta</h4>
              <p className="text-sm text-gray-600">Gunakan "Lokasi Saya" untuk auto-fill latitude/longitude</p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-3">
                3
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Verifikasi Data</h4>
              <p className="text-sm text-gray-600">Periksa preview sebelum menyimpan ke database</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCafePage;