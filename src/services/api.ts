// src/services/api.ts
import axios from 'axios';
import { Cafe } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ApiResponse<T> {
  success: boolean;
  count?: number;
  data: T;
  message?: string;
}

export interface FilterParams {
  has_wifi?: boolean;
  outdoor_seating?: boolean;
  open_24h?: boolean;
  suitable_for?: string;
}

export interface SearchParams {
  q: string;
}

// Cafe API calls
export const cafeApi = {
  // Get all cafes
  getAllCafes: async (): Promise<Cafe[]> => {
    const response = await api.get<ApiResponse<Cafe[]>>('/cafes');
    return response.data.data;
  },

  // Get cafe by ID
  getCafeById: async (id: number): Promise<Cafe> => {
    const response = await api.get<ApiResponse<Cafe>>(`/cafes/${id}`);
    return response.data.data;
  },

  // Search cafes
  searchCafes: async (query: string): Promise<Cafe[]> => {
    const response = await api.get<ApiResponse<Cafe[]>>('/cafes/search', {
      params: { q: query }
    });
    return response.data.data;
  },

  // Filter cafes
  filterCafes: async (filters: FilterParams): Promise<Cafe[]> => {
    const params: Record<string, string | boolean> = {};
    
    if (filters.has_wifi !== undefined) params.has_wifi = filters.has_wifi;
    if (filters.outdoor_seating !== undefined) params.outdoor_seating = filters.outdoor_seating;
    if (filters.open_24h !== undefined) params.open_24h = filters.open_24h;
    if (filters.suitable_for) params.suitable_for = filters.suitable_for;
    
    const response = await api.get<ApiResponse<Cafe[]>>('/cafes/filter/by-features', { params });
    return response.data.data;
  },

  // Add new cafe
  addCafe: async (cafe: Omit<Cafe, 'id'>): Promise<Cafe> => {
    const response = await api.post<ApiResponse<Cafe>>('/cafes', cafe);
    return response.data.data;
  },

  // Update cafe
  updateCafe: async (id: number, cafe: Partial<Cafe>): Promise<Cafe> => {
    const response = await api.put<ApiResponse<Cafe>>(`/cafes/${id}`, cafe);
    return response.data.data;
  },

  // Delete cafe
  deleteCafe: async (id: number): Promise<void> => {
    await api.delete(`/cafes/${id}`);
  },
};

export default api;