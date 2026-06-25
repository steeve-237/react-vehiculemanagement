// src/api/users.ts
import { api } from './client';
import type { 
  User, 
  UserType, 
  PaginatedResponse,
  AdminCreateUserData,
  UpdateUserData,
  UserFilters
} from './types';

// ✅ Les interfaces sont importées depuis types.ts
// Plus besoin de les redéfinir ici

/**
 * ✅ Récupérer la liste des utilisateurs (Admin uniquement)
 */
export const getUsers = async (filters?: UserFilters): Promise<PaginatedResponse<User>> => {
  const params = new URLSearchParams();
  
  if (filters?.search) params.append('search', filters.search);
  if (filters?.user_type) params.append('user_type', filters.user_type);
  if (filters?.is_active !== undefined) params.append('is_active', String(filters.is_active));
  if (filters?.is_verified !== undefined) params.append('is_verified', String(filters.is_verified));
  if (filters?.limit) params.append('limit', String(filters.limit));
  if (filters?.offset) params.append('offset', String(filters.offset));
  if (filters?.ordering) params.append('ordering', filters.ordering);
  
  const url = params.toString() ? `users/?${params.toString()}` : 'users/';
  return api.get<PaginatedResponse<User>>(url);
};

/**
 * ✅ Récupérer un utilisateur par ID
 */
export const getUser = async (userId: number): Promise<User> => {
  return api.get<User>(`users/${userId}/`);
};

/**
 * ✅ Récupérer l'utilisateur connecté
 */
export const getCurrentUser = async (): Promise<User> => {
  return api.get<User>('users/me/');
};

/**
 * ✅ Créer un utilisateur (Inscription publique → client)
 */
export const registerUser = async (data: {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
}): Promise<User> => {
  return api.post<User>('users/', data);
};

/**
 * ✅ Créer un utilisateur par l'admin (avec rôle personnalisé)
 */
export const adminCreateUser = async (data: AdminCreateUserData): Promise<User> => {
  return api.post<User>('users/admin-create/', data);
};

/**
 * ✅ Mettre à jour un utilisateur
 */
export const updateUser = async (userId: number, data: UpdateUserData): Promise<User> => {
  return api.patch<User>(`users/${userId}/`, data);
};

/**
 * ✅ Mettre à jour l'utilisateur connecté
 */
export const updateCurrentUser = async (data: UpdateUserData): Promise<User> => {
  return api.patch<User>('users/me/', data);
};

/**
 * ✅ Changer le rôle d'un utilisateur (Admin uniquement)
 */
export const changeUserRole = async (userId: number, userType: UserType): Promise<User> => {
  return api.patch<User>(`users/${userId}/change-role/`, { user_type: userType });
};

/**
 * ✅ Supprimer un utilisateur (Admin uniquement)
 */
export const deleteUser = async (userId: number): Promise<void> => {
  return api.delete(`users/${userId}/`);
};

/**
 * ✅ Vérifier un utilisateur (Admin uniquement)
 */
export const verifyUser = async (userId: number): Promise<void> => {
  return api.post(`users/${userId}/verify/`);
};

/**
 * ✅ Récupérer les locations d'un utilisateur
 */
export const getUserRentals = async (userId: number, filters?: { limit?: number; offset?: number }): Promise<PaginatedResponse<any>> => {
  const params = new URLSearchParams();
  if (filters?.limit) params.append('limit', String(filters.limit));
  if (filters?.offset) params.append('offset', String(filters.offset));
  const url = params.toString() ? `users/${userId}/rentals/?${params.toString()}` : `users/${userId}/rentals/`;
  return api.get(url);
};

/**
 * ✅ Récupérer les statistiques d'un utilisateur
 */
export const getUserStats = async (userId: number): Promise<{
  total_rentals: number;
  active_rentals: number;
  completed_rentals: number;
  total_spent: number;
  average_rating: number;
  total_reviews: number;
  member_since: string;
}> => {
  return api.get(`users/${userId}/stats/`);
};

// ✅ Export de tous les types pour faciliter l'import
export type { 
  AdminCreateUserData,
  UpdateUserData,
  UserFilters,
  User,
  UserType,
  PaginatedResponse
};

export default {
  getUsers,
  getUser,
  getCurrentUser,
  registerUser,
  adminCreateUser,
  updateUser,
  updateCurrentUser,
  changeUserRole,
  deleteUser,
  verifyUser,
  getUserRentals,
  getUserStats,
};