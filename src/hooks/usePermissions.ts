// src/hooks/usePermissions.ts
import { useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  isAdmin,
  isSuperAdmin,
  isAgentOrAdmin,
  isManagerOrAbove,
  isClient,
  isMechanic,
  isAuthenticated,
  getPermissionsForRole,
  type Permission,
  type UserRole,
} from '@/utils/permissions';

export const usePermissions = () => {
  const { user, role } = useAuth();
  
  return useMemo(() => ({
    /**
     * Utilisateur connecté
     */
    user,
    
    /**
     * Rôle de l'utilisateur
     */
    role,
    
    /**
     * Vérifie si l'utilisateur a une permission
     */
    can: (permission: Permission): boolean => hasPermission(permission),
    
    /**
     * Vérifie si l'utilisateur a au moins une des permissions
     */
    canAny: (permissions: Permission[]): boolean => hasAnyPermission(permissions),
    
    /**
     * Vérifie si l'utilisateur a toutes les permissions
     */
    canAll: (permissions: Permission[]): boolean => hasAllPermissions(permissions),
    
    /**
     * Vérifie si l'utilisateur est administrateur
     */
    isAdmin: isAdmin(),
    
    /**
     * Vérifie si l'utilisateur est super administrateur
     */
    isSuperAdmin: isSuperAdmin(),
    
    /**
     * Vérifie si l'utilisateur est agent ou admin
     */
    isAgentOrAdmin: isAgentOrAdmin(),
    
    /**
     * Vérifie si l'utilisateur est manager ou au-dessus
     */
    isManagerOrAbove: isManagerOrAbove(),
    
    /**
     * Vérifie si l'utilisateur est client
     */
    isClient: isClient(),
    
    /**
     * Vérifie si l'utilisateur est mécanicien
     */
    isMechanic: isMechanic(),
    
    /**
     * Vérifie si l'utilisateur est authentifié
     */
    isAuthenticated: isAuthenticated(),
    
    /**
     * Liste des permissions de l'utilisateur
     */
    permissions: role ? getPermissionsForRole(role) : [],
    
    /**
     * Vérifie si le rôle correspond
     */
    hasRole: (targetRole: UserRole): boolean => role === targetRole,
    
    /**
     * Vérifie si le rôle est dans la liste
     */
    hasAnyRole: (roles: UserRole[]): boolean => roles.includes(role as UserRole),
    
  }), [user, role]);
};

export default usePermissions;