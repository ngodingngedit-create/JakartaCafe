// src/components/CafeMap.tsx
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Cafe } from '../types';
import { Coffee, Wifi, Sun, Clock, Music, Car, MapPin, Navigation, Crosshair } from 'lucide-react';
import { cafeApi } from '../services/api';

// Custom cafe icon
const cafeIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzA4NzUwRiIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij48cGF0aCBkPSJNMTggNnY2YzAgNS41NS0zLjg0IDEwLjc0LTkgMTEtNS4xNi0uMjctOS0zLjYtOS05VjVoM2EzIDMgMCAwMDAtNkgzYTMgMyAwIDAwMCA2aC4zNUMzLjY5IDYuMTUgMyAzLjY2IDMgMWExIDEgMCAwMTEtMWg0YTEgMSAwIDExMCAyaC0uNjVDNi41NCAzIDcgMy44MyA3IDV2LjU0QzcgOC40OCA4LjU2IDExIDExIDExaDFhNSA1IDAgMDA1LTVWNmgtM2EzIDMgMCAwMDAtNmg0YTMgMyAwIDAwMCA2em0tMyAxMUg1YTIgMiAwIDAwMi0yVjhhMiAyIDAgMDAtMi0yaC0uNUM0LjI4IDYuMzQgNCA3LjM4IDQgOC41VjE0YTYgNiAwIDAxNiA2aDJjLjgzIDAgMS42NC0uMTUgMi40MS0uNDNBMi45OSAyLjk5IDAgMDExNSAxN3ptMi0xMWEzIDMgMCAwMC02IDB2NmEzIDMgMCAxMDYgMFY2eiIvPjwvc3ZnPg==',
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35],
  className: 'cafe-marker'
});

const defaultIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

interface CafeMapProps {
  searchQuery?: string;
  filters?: {
    hasWifi?: boolean;
    outdoorSeating?: boolean;
    open24h?: boolean;
    suitableFor?: string[];
  };
}

const CafeMap: React.FC<CafeMapProps> = ({ searchQuery = '', filters }) => {
  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [filteredCafes, setFilteredCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<[number, number]>([-6.2088, 106.8456]);
  const [selectedCafe, setSelectedCafe] = useState<Cafe | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch cafes from API
  useEffect(() => {
    fetchCafes();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = [...cafes];

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(cafe =>
        cafe.name.toLowerCase().includes(query) ||
        cafe.address.toLowerCase().includes(query) ||
        cafe.description.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (filters) {
      if (filters.hasWifi) {
        result = result.filter(cafe => cafe.has_wifi);
      }
      if (filters.outdoorSeating) {
        result = result.filter(cafe => cafe.outdoor_seating);
      }
      if (filters.open24h) {
        result = result.filter(cafe => cafe.open_24h);
      }
      if (filters.suitableFor && filters.suitableFor.length > 0) {
        result = result.filter(cafe =>
          filters.suitableFor?.some(item => cafe.suitable_for.includes(item))
        );
      }
    }

    setFilteredCafes(result);
  }, [cafes, searchQuery, filters]);

  const fetchCafes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await cafeApi.getAllCafes();
      setCafes(data);
      setFilteredCafes(data);
    } catch (err) {
      console.error('Error fetching cafes:', err);
      setError('Gagal memuat data kafe. Pastikan server API berjalan di http://localhost:3001');
    } finally {
      setLoading(false);
    }
  };

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        () => {
          console.log('Using default Jakarta location');
        }
      );
    }
  }, []);

  // Map events component
  const MapEvents = () => {
    useMapEvents({
      load: () => {
        setMapReady(true);
      }
    });
    return null;
  };

  // Component to handle map resize
  const ResizeMap = () => {
    const map = useMapEvents({});
    useEffect(() => {
      const resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      const container = map.getContainer();
      resizeObserver.observe(container);

      // Also force a check on mount/updates
      setTimeout(() => map.invalidateSize(), 300);

      return () => {
        resizeObserver.disconnect();
      };
    }, [map]);
    return null;
  };

  // Locate Control Component
  const LocateControl = () => {
    const map = useMapEvents({});

    const handleLocate = () => {
      map.locate().on("locationfound", function (e) {
        setUserLocation([e.latlng.lat, e.latlng.lng]);
        map.flyTo(e.latlng, map.getZoom());
      });
    };

    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleLocate();
        }}
        className="absolute bottom-20 right-4 bg-white p-3 rounded-full shadow-lg z-[1000] hover:bg-gray-50 transition-colors text-blue-600 border border-gray-100"
        title="Lokasi Saya"
      >
        <Crosshair size={24} />
      </button>
    );
  };

  const handleRefresh = () => {
    fetchCafes();
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Map Container */}
      <div className="flex-1 relative">
        <MapContainer
          center={userLocation}
          zoom={13}
          className="h-full w-full"
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapEvents />
          <ResizeMap />
          <LocateControl />

          {/* User Location Marker */}
          <Marker position={userLocation} icon={defaultIcon}>
            <Popup>
              <div className="p-2">
                <div className="font-semibold text-blue-600">📍 Lokasi Anda</div>
                <p className="text-sm text-gray-600">Kafe akan ditampilkan di sekitar sini</p>
              </div>
            </Popup>
          </Marker>

          {/* Cafe Markers */}
          {filteredCafes.map((cafe) => (
            <Marker
              key={cafe.id}
              position={[cafe.latitude, cafe.longitude]}
              icon={cafeIcon}
              eventHandlers={{
                click: () => setSelectedCafe(cafe),
              }}
            >
              <Popup className="custom-popup">
                <div className="p-3 min-w-[280px]">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-gray-800">{cafe.name}</h3>
                    {cafe.rating && (
                      <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-bold">
                        ⭐ {cafe.rating.toFixed(1)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <MapPin size={14} className="mr-1" />
                    <span>{cafe.address}</span>
                  </div>

                  {cafe.description && (
                    <p className="text-gray-700 text-sm mb-3">{cafe.description}</p>
                  )}

                  {/* Facilities */}
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {cafe.has_wifi && (
                        <span className="inline-flex items-center bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                          <Wifi size={12} className="mr-1" /> WiFi
                        </span>
                      )}
                      {cafe.outdoor_seating && (
                        <span className="inline-flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                          <Sun size={12} className="mr-1" /> Outdoor
                        </span>
                      )}
                      {cafe.open_24h && (
                        <span className="inline-flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                          <Clock size={12} className="mr-1" /> 24 Jam
                        </span>
                      )}
                      {cafe.live_music && (
                        <span className="inline-flex items-center bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
                          <Music size={12} className="mr-1" /> Live Music
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Use userLocation if available for precise directions
                        const origin = userLocation ? `&origin=${userLocation[0]},${userLocation[1]}` : '';
                        window.open(`https://www.google.com/maps/dir/?api=1${origin}&destination=${cafe.latitude},${cafe.longitude}`, '_blank');
                      }}
                      className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <Navigation size={14} className="text-blue-600" />
                      Rute
                    </button>
                    <button
                      onClick={() => setSelectedCafe(cafe)}
                      className="flex-[2] btn-primary flex items-center justify-center py-2 rounded-lg font-medium text-sm gap-2"
                    >
                      <Coffee size={16} />
                      Detail
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-700 font-medium">Memuat peta kafe...</p>
              <p className="text-gray-500 text-sm mt-1">Sedang mengambil data dari server</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && !loading && (
          <div className="absolute top-4 right-4 bg-red-50 border border-red-200 rounded-xl shadow-lg p-4 max-w-sm z-50 animate-fade-in">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                  !
                </div>
              </div>
              <div className="ml-3">
                <h3 className="font-semibold text-red-800">Error</h3>
                <p className="text-red-700 text-sm mt-1">{error}</p>
                <div className="mt-3 flex space-x-3">
                  <button
                    onClick={handleRefresh}
                    className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200"
                  >
                    Coba Lagi
                  </button>
                  <button
                    onClick={() => setError(null)}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="absolute top-4 left-4 bg-white rounded-xl shadow-lg p-4 max-w-sm z-10 animate-fade-in">
          <div className="flex items-center mb-2">
            <Coffee className="text-cafe-brown mr-2" size={24} />
            <h3 className="font-bold text-lg text-gray-800">Jakarta Cafe Finder</h3>
          </div>
          <p className="text-gray-600 text-sm mb-2">
            Ditemukan <span className="font-bold text-blue-600">{filteredCafes.length} kafe</span> di Jakarta.
            {searchQuery && (
              <span className="block mt-1">Hasil pencarian: "{searchQuery}"</span>
            )}
          </p>
          <div className="flex items-center text-gray-500 text-xs">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <span>Klik marker untuk info kafe</span>
          </div>
          {filteredCafes.length < cafes.length && (
            <button
              onClick={() => {
                // Reset filters/search
                window.location.reload();
              }}
              className="mt-3 text-blue-600 text-sm hover:underline"
            >
              Tampilkan semua kafe
            </button>
          )}
        </div>


        {/* Locate Control inside MapContainer context via Component */}
        {/* We can also just put it here since it uses useMapEvents internally? 
            Wait, components using useMap must be children of MapContainer.
            The button "Locate Me" in previous code (Line 328) was trying to access DOM manually. 
            We will replace that placeholder with our new proper component INSIDE MapContainer
        */}

        {/* Refresh Button */}

        {/* Refresh Button */}
        <button
          onClick={handleRefresh}
          className="absolute bottom-20 right-4 bg-white p-3 rounded-full shadow-lg z-10 hover:bg-gray-50 transition-colors"
          title="Refresh data"
        >
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Cafe Detail Modal */}
      {selectedCafe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedCafe.name}</h2>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin size={16} className="mr-2" />
                    <span>{selectedCafe.address}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCafe(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  &times;
                </button>
              </div>

              {/* Rating */}
              {selectedCafe.rating && (
                <div className="flex items-center mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-xl ${i < Math.floor(selectedCafe.rating!)
                          ? 'text-yellow-500'
                          : 'text-gray-300'
                          }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="ml-2 font-bold text-gray-800">{selectedCafe.rating.toFixed(1)}</span>
                  <span className="ml-2 text-gray-500">
                    ({selectedCafe.total_reviews} ulasan)
                  </span>
                </div>
              )}

              {/* Description */}
              {selectedCafe.description && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-700 mb-2">Deskripsi</h3>
                  <p className="text-gray-600">{selectedCafe.description}</p>
                </div>
              )}

              {/* Facilities Grid */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-4">Fasilitas</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { key: 'has_wifi', label: 'WiFi', icon: Wifi, color: 'text-green-600', value: selectedCafe.has_wifi },
                    { key: 'outdoor_seating', label: 'Outdoor', icon: Sun, color: 'text-yellow-600', value: selectedCafe.outdoor_seating },
                    { key: 'open_24h', label: '24 Jam', icon: Clock, color: 'text-blue-600', value: selectedCafe.open_24h },
                    { key: 'live_music', label: 'Live Music', icon: Music, color: 'text-purple-600', value: selectedCafe.live_music },
                    { key: 'venue_rental', label: 'Sewa Tempat', icon: Coffee, color: 'text-red-600', value: selectedCafe.venue_rental },
                  ].map((item) => (
                    item.value && (
                      <div key={item.key} className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                        <item.icon className={`h-8 w-8 ${item.color} mb-2`} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                    )
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              {(selectedCafe.contact || selectedCafe.instagram) && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-700 mb-3">Kontak</h3>
                  <div className="flex flex-wrap gap-4">
                    {selectedCafe.contact && (
                      <a
                        href={`tel:${selectedCafe.contact}`}
                        className="inline-flex items-center text-blue-600 hover:text-blue-800"
                      >
                        <span className="mr-2">📞</span>
                        {selectedCafe.contact}
                      </a>
                    )}
                    {selectedCafe.instagram && (
                      <a
                        href={`https://instagram.com/${selectedCafe.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-pink-600 hover:text-pink-800"
                      >
                        <span className="mr-2">📷</span>
                        {selectedCafe.instagram}
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setSelectedCafe(null)}
                  className="btn-secondary"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedCafe.name + ' ' + selectedCafe.address)}`;
                    window.open(url, '_blank');
                  }}
                  className="btn-primary"
                >
                  Buka di Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CafeMap;