import { useQuery } from '@tanstack/react-query';
import { api } from '@/api/client';
import type { DashboardStats, RevenueStats, ActivityLog, Rental, Vehicle } from '@/api/types';

export interface DashboardData {
  stats: {
    totalUsers: number;
    totalVehicles: number;
    totalRentals: number;
    totalSales: number;
    activeRentals: number;
    totalRevenue: number;
    periodRevenue: number;
    pendingServices: number;
    occupationRate: number;
  };
  changes: {
    users: number;
    vehicles: number;
    rentals: number;
    sales: number;
    revenue: number;
    services: number;
  };
  recentActivity: ActivityLog[];
  recentRentals: Rental[];
  popularVehicles: Vehicle[];
  period: string;
}

// ✅ Hook avec période dynamique
export const useDashboardStats = (period: 'week' | 'month' | 'year' = 'month') => {
  return useQuery<DashboardStats>({
    queryKey: ['dashboard', 'stats', period],
    queryFn: async () => {
      const response = await api.get<DashboardStats>('/dashboard/', {
        params: { period },
      });
      return response;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

// Hook pour récupérer les statistiques de revenus
export const useRevenueStats = (period: 'week' | 'month' | 'year' = 'month') => {
  return useQuery<RevenueStats>({
    queryKey: ['dashboard', 'revenue', period],
    queryFn: async () => {
      const response = await api.get<RevenueStats>('/revenue-stats/', {
        params: { period },
      });
      return response;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

// Hook pour récupérer l'activité récente
export const useRecentActivity = (limit: number = 10) => {
  return useQuery<ActivityLog[]>({
    queryKey: ['dashboard', 'activity', limit],
    queryFn: async () => {
      const response = await api.get<{ results: ActivityLog[] }>('/activity-logs/', {
        params: { limit, ordering: '-created_at' },
      });
      return response.results || [];
    },
    staleTime: 2 * 60 * 1000,
  });
};

// Hook pour récupérer les locations récentes
export const useRecentRentals = (limit: number = 5) => {
  return useQuery<Rental[]>({
    queryKey: ['dashboard', 'rentals', limit],
    queryFn: async () => {
      const response = await api.get<{ results: Rental[] }>('/rentals/', {
        params: { limit, ordering: '-created_at' },
      });
      return response.results || [];
    },
    staleTime: 2 * 60 * 1000,
  });
};

// ✅ Hook pour récupérer les véhicules populaires AVEC PAGINATION
export const usePopularVehicles = (params?: { limit?: number; offset?: number }) => {
  return useQuery<{ results: Vehicle[]; count: number }>({
    queryKey: ['dashboard', 'popular-vehicles', params],
    queryFn: async () => {
      const response = await api.get<{ results: Vehicle[]; count: number }>('/vehicles/', {
        params: {
          ordering: '-total_rentals',
          is_active: true,
          limit: params?.limit || 5,
          offset: params?.offset || 0,
        },
      });
      return response;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};