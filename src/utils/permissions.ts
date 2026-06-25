// src/utils/permissions.ts
import type { UserType } from '@/types';

/**
 * Types de rôles utilisateur (correspond aux UserType)
 */
export type UserRole = UserType | 'super_admin' | 'manager';

/**
 * Types de permissions
 */
export type Permission = 
  | 'view_vehicles'
  | 'manage_vehicles'
  | 'view_rentals'
  | 'create_rentals'
  | 'manage_rentals'
  | 'view_sales'
  | 'create_sales'
  | 'manage_sales'
  | 'manage_services'
  | 'manage_users'
  | 'manage_reviews'
  | 'create_reviews'
  | 'view_analytics'
  | 'view_profile'
  | 'manage_notifications';

/**
 * Mapping des rôles vers leurs permissions
 */
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  super_admin: [
    'view_vehicles', 'manage_vehicles',
    'view_rentals', 'create_rentals', 'manage_rentals',
    'view_sales', 'create_sales', 'manage_sales',
    'manage_services',
    'manage_users',
    'manage_reviews', 'create_reviews',
    'view_analytics',
    'view_profile',
    'manage_notifications',
  ],
  admin: [
    'view_vehicles', 'manage_vehicles',
    'view_rentals', 'create_rentals', 'manage_rentals',
    'view_sales', 'create_sales', 'manage_sales',
    'manage_services',
    'manage_users',
    'manage_reviews', 'create_reviews',
    'view_analytics',
    'view_profile',
    'manage_notifications',
  ],
  manager: [
    'view_vehicles',
    'view_rentals', 'manage_rentals',
    'view_sales', 'manage_sales',
    'manage_services',
    'view_analytics',
    'view_profile',
  ],
  agent: [
    'view_vehicles',
    'view_rentals', 'create_rentals', 'manage_rentals',
    'view_sales', 'create_sales', 'manage_sales',
    'view_profile',
  ],
  mechanic: [
    'view_vehicles',
    'view_rentals',
    'manage_services',
    'view_profile',
  ],
  client: [
    'view_vehicles',
    'create_rentals',
    'create_reviews',
    'view_profile',
  ],
};

/**
 * Mapping UserType -> UserRole
 */
export const USER_TYPE_TO_ROLE: Record<UserType, UserRole> = {
  admin: 'admin',
  agent: 'agent',
  client: 'client',
  mechanic: 'mechanic',
};

/**
 * Récupère le rôle de l'utilisateur depuis le localStorage
 */
export const getUserRole = (): UserRole | null => {
  const role = localStorage.getItem('user_role');
  if (role && Object.keys(ROLE_PERMISSIONS).includes(role)) {
    return role as UserRole;
  }
  
  // Fallback: utiliser user_type
  const userType = localStorage.getItem('user_type') as UserType | null;
  if (userType && USER_TYPE_TO_ROLE[userType]) {
    return USER_TYPE_TO_ROLE[userType];
  }
  
  return null;
};

/**
 * Vérifie si l'utilisateur a une permission spécifique
 */
export const hasPermission = (permission: Permission): boolean => {
  const role = getUserRole();
  if (!role) return false;
  const permissions = ROLE_PERMISSIONS[role];
  return permissions?.includes(permission) || false;
};

/**
 * Vérifie si l'utilisateur a au moins une des permissions
 */
export const hasAnyPermission = (permissions: Permission[]): boolean => {
  return permissions.some(p => hasPermission(p));
};

/**
 * Vérifie si l'utilisateur a toutes les permissions
 */
export const hasAllPermissions = (permissions: Permission[]): boolean => {
  return permissions.every(p => hasPermission(p));
};

/**
 * Vérifie si l'utilisateur est administrateur
 */
export const isAdmin = (): boolean => {
  const role = getUserRole();
  return role === 'super_admin' || role === 'admin';
};

/**
 * Vérifie si l'utilisateur est super administrateur
 */
export const isSuperAdmin = (): boolean => {
  return getUserRole() === 'super_admin';
};

/**
 * Vérifie si l'utilisateur est agent ou admin
 */
export const isAgentOrAdmin = (): boolean => {
  const role = getUserRole();
  return role === 'admin' || role === 'super_admin' || role === 'agent';
};

/**
 * Vérifie si l'utilisateur est manager ou admin
 */
export const isManagerOrAbove = (): boolean => {
  const role = getUserRole();
  return role === 'admin' || role === 'super_admin' || role === 'manager';
};

/**
 * Vérifie si l'utilisateur est client
 */
export const isClient = (): boolean => {
  return getUserRole() === 'client';
};

/**
 * Vérifie si l'utilisateur est mécanicien
 */
export const isMechanic = (): boolean => {
  return getUserRole() === 'mechanic';
};

/**
 * Vérifie si l'utilisateur est authentifié
 */
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('access_token');
};

/**
 * Récupère les informations de l'utilisateur depuis localStorage
 */
export const getUserInfo = () => {
  try {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
  } catch (e) {
    // Ignorer
  }
  return null;
};

/**
 * Définit le rôle de l'utilisateur dans le localStorage
 */
export const setUserRole = (role: UserRole): void => {
  localStorage.setItem('user_role', role);
};

/**
 * Efface les données d'authentification
 */
export const clearAuthData = (): void => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('user_role');
  localStorage.removeItem('user_type');
  localStorage.removeItem('user');
};

/**
 * Obtient la liste des permissions d'un rôle
 */
export const getPermissionsForRole = (role: UserRole): Permission[] => {
  return ROLE_PERMISSIONS[role] || [];
};