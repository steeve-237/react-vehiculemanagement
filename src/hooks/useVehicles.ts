import { useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import { api } from '@/api/client';
import { toast } from 'sonner';
import type { 
  Vehicle, 
  VehicleFormData, 
  VehicleFilters, 
  VehicleStats,
  Brand,
  Category,
  VehicleModel,
  Review,
  Rental,
} from '@/api/types';
import { useInvalidateActivities } from './useActivities';

// ============================================
// GESTION DES ERREURS
// ============================================

const handleMutationError = (error: any, defaultMessage: string) => {
  const message = error.response?.data?.detail 
    || error.response?.data?.message 
    || error.message 
    || defaultMessage;
  toast.error(message);
  console.error('Mutation error:', error);
  return message;
};

// ============================================
// HOOKS DE LECTURE
// ============================================

/**
 * Récupérer la liste des véhicules avec filtres
 */
export const useVehicles = (params?: VehicleFilters) => {
  return useQuery<{ results: Vehicle[]; count: number }>({
    queryKey: ['vehicles', params],
    queryFn: () => api.get<{ results: Vehicle[]; count: number }>('/vehicles/', { params }),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

/**
 * Récupérer un véhicule spécifique
 */
export const useVehicle = (id: number | undefined) => {
  return useQuery<Vehicle>({
    queryKey: ['vehicle', id],
    queryFn: () => {
      if (!id) throw new Error('ID du véhicule non fourni');
      return api.get<Vehicle>(`/vehicles/${id}/`);
    },
    enabled: !!id && !isNaN(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

/**
 * Récupérer les marques
 */
export const useBrands = () => {
  return useQuery<Brand[]>({
    queryKey: ['brands'],
    queryFn: async () => {
      const response = await api.get<Brand[] | { results: Brand[]} | any>('/brands/');
      if (Array.isArray(response)) {
        return response;
      }
      if (response?.results && Array.isArray(response.results)) {
        return response.results;
      }
      if (response?.data && Array.isArray(response.data)) {
        return response.data;
      }
      return [];
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
};

/**
 * Récupérer les catégories
 */
export const useCategories = () => {
  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await api.get<Category[] | { results: Category[] } |any>('/categories/');
      if (Array.isArray(response)) {
        return response;
      }
      if (response?.results && Array.isArray(response.results)) {
        return response.results;
      }
      if (response?.data && Array.isArray(response.data)) {
        return response.data;
      }
      return [];
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
};

/**
 * Récupérer les modèles par marque
 */
export const useModelsByBrand = (brandId: number | undefined) => {
  return useQuery<VehicleModel[]>({
    queryKey: ['models', brandId],
    queryFn: async () => {
      if (!brandId) return [];
      const response = await api.get<VehicleModel[] | { results: VehicleModel[] } | any>(`/brands/${brandId}/models/`);
      if (Array.isArray(response)) {
        return response;
      }
      if (response?.results && Array.isArray(response.results)) {
        return response.results;
      }
      if (response?.data && Array.isArray(response.data)) {
        return response.data;
      }
      return [];
    },
    enabled: !!brandId,
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
};

/**
 * Récupérer les modèles de véhicules
 */
export const useVehicleModels = (params?: any) => {
  return useQuery<VehicleModel[]>({
    queryKey: ['vehicle-models', params],
    queryFn: async () => {
      const response = await api.get<VehicleModel[] | { results: VehicleModel[] } | any>('/vehicle-models/', { params });
      if (Array.isArray(response)) {
        return response;
      }
      if (response?.results && Array.isArray(response.results)) {
        return response.results;
      }
      if (response?.data && Array.isArray(response.data)) {
        return response.data;
      }
      return [];
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
};

/**
 * Récupérer les statistiques des véhicules
 */
export const useVehicleStats = (filters?: VehicleFilters) => {
  return useQuery<VehicleStats>({
    queryKey: ['vehicles', 'stats', filters],
    queryFn: async () => {
      const response = await api.get<VehicleStats>('/vehicles/stats/', { params: filters });
      return response;
    },
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};

/**
 * Récupérer les véhicules à la une
 */
export const useFeaturedVehicles = (limit: number = 6) => {
  return useQuery<Vehicle[]>({
    queryKey: ['vehicles', 'featured', limit],
    queryFn: async () => {
      const response = await api.get<{ results: Vehicle[] }>('/vehicles/', {
        params: {
          is_featured: true,
          is_active: true,
          limit,
        },
      });
      return response.results || [];
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

/**
 * Récupérer les images d'un véhicule
 */
export const useVehicleImages = (id: number | undefined) => {
  return useQuery<{ images: { id: number; image: string; is_main: boolean; url: string }[] }>({
    queryKey: ['vehicle', id, 'images'],
    queryFn: async () => {
      if (!id) throw new Error('ID du véhicule non fourni');
      const response = await api.get<{ images: { id: number; image: string; is_main: boolean; url: string }[] }>(`/vehicles/${id}/images/`);
      return response;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Récupérer les avis d'un véhicule
 */
export const useVehicleReviews = (id: number | undefined, params?: any) => {
  return useQuery<{ results: Review[] }>({
    queryKey: ['vehicle', id, 'reviews', params],
    queryFn: async () => {
      if (!id) throw new Error('ID du véhicule non fourni');
      const response = await api.get<{ results: Review[] }>(`/vehicles/${id}/reviews/`, { params });
      return response;
    },
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
  });
};

/**
 * Récupérer l'historique des locations d'un véhicule
 */
export const useVehicleRentalHistory = (id: number | undefined, params?: any) => {
  return useQuery<{ results: Rental[] }>({
    queryKey: ['vehicle', id, 'rental-history', params],
    queryFn: async () => {
      if (!id) throw new Error('ID du véhicule non fourni');
      const response = await api.get<{ results: Rental[] }>(`/vehicles/${id}/rental_history/`, { params });
      return response;
    },
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
  });
};

// ============================================
// HOOKS DE MUTATION
// ============================================

/**
 * Créer un véhicule
 */
export const useCreateVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation<Vehicle, Error, VehicleFormData>({
    mutationFn: async (data: VehicleFormData) => {
      const formData = new FormData();
      
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          if (key === 'features' && Array.isArray(value)) {
            formData.append(key, JSON.stringify(value));
          } else if (key === 'main_image' && value instanceof File) {
            formData.append(key, value);
          } else {
            formData.append(key, String(value));
          }
        }
      });

      return api.post<Vehicle>('/vehicles/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['vehicles', 'stats'] });
      toast.success('Véhicule créé avec succès');
    },
    onError: (error: any) => handleMutationError(error, 'Échec de la création du véhicule'),
  });
};

/**
 * Mettre à jour un véhicule
 */
export const useUpdateVehicle = (id: number) => {
  const queryClient = useQueryClient();

  return useMutation<Vehicle, Error, VehicleFormData>({
    mutationFn: async (data: VehicleFormData) => {
      const formData = new FormData();
      
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          if (key === 'features' && Array.isArray(value)) {
            formData.append(key, JSON.stringify(value));
          } else if (key === 'main_image' && value instanceof File) {
            formData.append(key, value);
          } else {
            formData.append(key, String(value));
          }
        }
      });

      return api.patch<Vehicle>(`/vehicles/${id}/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['vehicle', id] });
      queryClient.invalidateQueries({ queryKey: ['vehicles', 'stats'] });
      toast.success('Véhicule mis à jour avec succès');
    },
    onError: (error: any) => handleMutationError(error, 'Échec de la mise à jour du véhicule'),
  });
};

/**
 * Supprimer un véhicule
 */
export const useDeleteVehicle = () => {
  const queryClient = useQueryClient();
  const invalidateActivities = useInvalidateActivities();

  return useMutation<void, Error, number>({
    mutationFn: async (id: number) => {
      try {
        await api.delete(`/vehicles/${id}/`);
        return;
      } catch (error: any) {
        const message = error.response?.data?.detail 
          || error.response?.data?.error
          || error.message 
          || 'Erreur lors de la suppression';
        throw new Error(message);
      }
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['vehicles', 'stats'] });
      queryClient.invalidateQueries({ queryKey: ['vehicles', 'popular'] });
      queryClient.invalidateQueries({ queryKey: ['vehicle', id] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      
      invalidateActivities();
      
      toast.success('Véhicule supprimé avec succès');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Échec de la suppression du véhicule');
      console.error('❌ Delete vehicle error:', error);
    },
  });
};


/**
 * Changer le statut d'un véhicule
 */
export const useUpdateVehicleStatus = () => {
  const queryClient = useQueryClient();

  return useMutation<Vehicle, Error, { id: number; status: string }>({
    mutationFn: ({ id, status }) => api.patch<Vehicle>(`/vehicles/${id}/`, { status }),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['vehicle', id] });
      queryClient.invalidateQueries({ queryKey: ['vehicles', 'stats'] });
      toast.success('Statut mis à jour avec succès');
    },
    onError: (error: any) => handleMutationError(error, 'Échec de la mise à jour du statut'),
  });
};

// ============================================
// HOOKS UTILITAIRES
// ============================================

/**
 * Vérifier la disponibilité d'un véhicule
 */
export const useVehicleAvailability = (id: number, startDate?: string, endDate?: string) => {
  return useQuery<{ vehicle_id: number; is_available: boolean; start_date: string; end_date: string }>({
    queryKey: ['vehicle', id, 'availability', startDate, endDate],
    queryFn: () => api.get<{ vehicle_id: number; is_available: boolean; start_date: string; end_date: string }>(`/vehicles/${id}/availability/`, {
      params: { start_date: startDate, end_date: endDate }
    }),
    enabled: !!id && !!startDate && !!endDate,
    staleTime: 1 * 60 * 1000,
  });
};

/**
 * Récupérer les véhicules populaires avec pagination
 */
export const usePopularVehicles = (params?: { limit?: number; offset?: number }) => {
  return useQuery<{ results: Vehicle[]; count: number }>({
    queryKey: ['vehicles', 'popular', params],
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
  });
};

/**
 * Recherche avancée de véhicules
 */
export const useVehicleSearch = (query: string, filters?: VehicleFilters) => {
  return useQuery<{ results: Vehicle[]; count: number }>({
    queryKey: ['vehicles', 'search', query, filters],
    queryFn: async () => {
      const response = await api.get<{ results: Vehicle[]; count: number }>('/vehicles/', {
        params: {
          search: query,
          ...filters,
        },
      });
      return response;
    },
    enabled: query.length > 2,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};
