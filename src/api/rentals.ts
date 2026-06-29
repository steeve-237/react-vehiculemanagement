// src/api/rentals.ts
import { api } from './client';
import type { Rental, PaginatedResponse } from './types';

export interface RentalFilters {
  status?: string;
  user?: number;
  vehicle?: number;
  agent?: number;
  start_date_from?: string;
  start_date_to?: string;
  end_date_from?: string;
  end_date_to?: string;
  search?: string;
  is_paid?: boolean;
  is_overdue?: boolean;
  limit?: number;
  offset?: number;
  ordering?: string;
}

export interface CreateRentalData {
  vehicle: number;
  start_date: string;
  end_date: string;
  pickup_location: string;
  return_location: string;
  notes?: string;
}

export interface UpdateRentalData {
  start_date?: string;
  end_date?: string;
  pickup_location?: string;
  return_location?: string;
  notes?: string;
  status?: string;
}

// ✅ Récupérer la liste des locations
export const getRentals = async (filters?: RentalFilters): Promise<PaginatedResponse<Rental>> => {
  const params = new URLSearchParams();
  
  Object.entries(filters || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, String(value));
    }
  });
  
  const url = params.toString() ? `rentals/?${params.toString()}` : 'rentals/';
  return api.get<PaginatedResponse<Rental>>(url);
};

// ✅ Récupérer une location spécifique
export const getRental = async (id: number): Promise<Rental> => {
  return api.get<Rental>(`rentals/${id}/`);
};

// ✅ Créer une location
export const createRental = async (data: CreateRentalData): Promise<Rental> => {
  return api.post<Rental>('rentals/', data);
};

// ✅ Mettre à jour une location
export const updateRental = async (id: number, data: UpdateRentalData): Promise<Rental> => {
  return api.patch<Rental>(`rentals/${id}/`, data);
};

// ✅ Actions sur les locations
export const confirmRental = async (id: number): Promise<{ detail: string }> => {
  return api.post(`rentals/${id}/confirm/`);
};

export const cancelRental = async (id: number): Promise<{ detail: string }> => {
  return api.post(`rentals/${id}/cancel/`);
};

export const startRental = async (id: number): Promise<{ detail: string }> => {
  return api.post(`rentals/${id}/start/`);
};

export const completeRental = async (id: number): Promise<{ detail: string; late_fee?: number }> => {
  return api.post(`rentals/${id}/complete/`);
};

// ✅ Historique et statistiques
export const getRentalHistory = async (id: number): Promise<any[]> => {
  return api.get(`rentals/${id}/history/`);
};

export const getRentalStats = async (params?: { period?: string }): Promise<any> => {
  const url = params?.period ? `rentals/stats/?period=${params.period}` : 'rentals/stats/';
  return api.get(url);
};