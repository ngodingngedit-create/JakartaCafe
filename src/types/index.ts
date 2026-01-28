// src/types/index.ts
export interface Cafe {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  description: string;
  has_wifi: boolean;
  outdoor_seating: boolean;
  open_24h: boolean;
  suitable_for: string[];
  venue_rental: boolean;
  live_music: boolean;
  vehicle_access: string[];
  contact?: string;
  instagram?: string;
  rating?: number;
  total_reviews?: number;
}

export interface FilterOptions {
  hasWifi: boolean;
  outdoorSeating: boolean;
  open24h: boolean;
  liveMusic: boolean;
  venueRental: boolean;
  suitableFor: string[];
  vehicleAccess: string[];
}