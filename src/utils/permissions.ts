// src/utils/permissions.ts

// ============================================
// TYPES
// ============================================

/**
 * Types de rôles utilisateur
 */
export type UserRole = 'admin' | 'agent' | 'client' | 'mechanic' | 'super_admin' | 'manager';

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
  | 'view_services'
  | 'manage_users'
  | 'manage_reviews'
  | 'create_reviews'
  | 'view_analytics'
  | 'view_profile'
  | 'manage_notifications'
  // ✅ Permissions pour les demandes clients
  | 'view_requests'
  | 'manage_requests'
  | 'create_requests'
  | 'approve_requests'
  | 'reject_requests'
  | 'change_request_status';

/**
 * Types d'utilisateurs (backend)
 */
export type UserType = 'admin' | 'agent' | 'client' | 'mechanic';

// ============================================
// MAPPING DES PERMISSIONS PAR RÔLE
// ============================================

/**
 * Mapping complet des rôles vers leurs permissions
 */
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  // ✅ Super Admin - Toutes les permissions
  super_admin: [
    'view_vehicles', 'manage_vehicles',
    'view_rentals', 'create_rentals', 'manage_rentals',
    'view_sales', 'create_sales', 'manage_sales',
    'manage_services', 'view_services',
    'manage_users',
    'manage_reviews', 'create_reviews',
    'view_analytics',
    'view_profile',
    'manage_notifications',
    // Demandes
    'view_requests', 'manage_requests', 'create_requests',
    'approve_requests', 'reject_requests', 'change_request_status',
  ],
  
  // ✅ Admin - Toutes les permissions sauf super_admin spécifiques
  admin: [
    'view_vehicles', 'manage_vehicles',
    'view_rentals', 'create_rentals', 'manage_rentals',
    'view_sales', 'create_sales', 'manage_sales',
    'manage_services', 'view_services',
    'manage_users',
    'manage_reviews', 'create_reviews',
    'view_analytics',
    'view_profile',
    'manage_notifications',
    // Demandes
    'view_requests', 'manage_requests', 'create_requests',
    'approve_requests', 'reject_requests', 'change_request_status',
  ],
  
  // ✅ Manager - Gestion avancée sans création/modification
  manager: [
    'view_vehicles',
    'view_rentals', 'manage_rentals',
    'view_sales', 'manage_sales',
    'manage_services', 'view_services',
    'view_analytics',
    'view_profile',
    'view_requests', 'manage_requests',
  ],
  
  // ✅ Agent - Gestion opérationnelle
  agent: [
    'view_vehicles',
    'view_rentals', 'create_rentals', 'manage_rentals',
    'view_sales', 'create_sales', 'manage_sales',
    'view_services',
    'view_profile',
    // Demandes
    'view_requests', 'manage_requests',
    'approve_requests', 'reject_requests', 'change_request_status',
  ],
  
  // ✅ Mécanicien - Focus sur les services
  mechanic: [
    'view_vehicles',
    'view_rentals',
    'manage_services', 'view_services',
    'view_profile',
  ],
  
  // ✅ Client - Accès limité
  client: [
    'view_vehicles',
    'create_rentals', 'view_rentals',
    'create_reviews',
    'view_profile',
    // Demandes
    'create_requests', 'view_requests',
  ],
};

// ============================================
// MAPPING USER_TYPE -> ROLE
// ============================================

/**
 * Mapping UserType (backend) vers UserRole (frontend)
 */
export const USER_TYPE_TO_ROLE: Record<UserType, UserRole> = {
  admin: 'admin',
  agent: 'agent',
  client: 'client',
  mechanic: 'mechanic',
};

// ============================================
// FONCTIONS DE BASE
// ============================================

/**
 * Récupère le rôle de l'utilisateur depuis le localStorage
 */
export const getUserRole = (): UserRole | null => {
  // 1. Vérifier d'abord user_role
  const role = localStorage.getItem('user_role');
  if (role && Object.keys(ROLE_PERMISSIONS).includes(role)) {
    return role as UserRole;
  }
  
  // 2. Fallback: utiliser user_type
  const userType = localStorage.getItem('user_type') as UserType | null;
  if (userType && USER_TYPE_TO_ROLE[userType]) {
    return USER_TYPE_TO_ROLE[userType];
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
 * Vérifie si l'utilisateur est authentifié
 */
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('access_token');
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

// ============================================
// FONCTIONS DE PERMISSIONS
// ============================================

/**
 * Vérifie si l'utilisateur a une permission spécifique
 */
export const hasPermission = (permission: Permission): boolean => {
  const role = getUserRole();
  if (!role) return false;
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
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
 * Obtient la liste des permissions d'un rôle
 */
export const getPermissionsForRole = (role: UserRole): Permission[] => {
  return ROLE_PERMISSIONS[role] || [];
};

// ============================================
// FONCTIONS DE VÉRIFICATION DE RÔLE
// ============================================

/**
 * Vérifie si l'utilisateur est administrateur (admin ou super_admin)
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

// ============================================
// FONCTIONS D'INFORMATIONS UTILISATEUR
// ============================================

/**
 * Récupère les informations de l'utilisateur depuis localStorage
 */
export const getUserInfo = (): any => {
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

// ============================================
// EXPORT PAR DÉFAUT
// ============================================

export default {
  getUserRole,
  setUserRole,
  isAuthenticated,
  clearAuthData,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  getPermissionsForRole,
  isAdmin,
  isSuperAdmin,
  isAgentOrAdmin,
  isManagerOrAbove,
  isClient,
  isMechanic,
  getUserInfo,
  ROLE_PERMISSIONS,
  USER_TYPE_TO_ROLE,
};