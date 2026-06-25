// src/components/auth/PermissionGuard.tsx
import React from 'react';
import { usePermissions } from '@/hooks/usePermissions';
import { type Permission, type UserRole } from '@/utils/permissions';

interface PermissionGuardProps {
  children: React.ReactNode;
  /**
   * Permission requise (une seule)
   */
  permission?: Permission;
  /**
   * Permissions requises (au moins une)
   */
  permissions?: Permission[];
  /**
   * Rôle requis (un seul)
   */
  role?: UserRole;
  /**
   * Rôles requis (au moins un)
   */
  roles?: UserRole[];
  /**
   * Contenu à afficher si l'utilisateur n'a pas les permissions
   */
  fallback?: React.ReactNode;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({
  children,
  permission,
  permissions = [],
  role,
  roles = [],
  fallback = null,
}) => {
  const { can, canAny, hasRole, hasAnyRole, isAuthenticated } = usePermissions();

  // Si non authentifié, afficher le fallback
  if (!isAuthenticated) {
    return <>{fallback}</>;
  }

  // Vérifier les rôles
  if (role && !hasRole(role)) {
    return <>{fallback}</>;
  }

  if (roles.length > 0 && !hasAnyRole(roles)) {
    return <>{fallback}</>;
  }

  // Vérifier les permissions
  if (permission && !can(permission)) {
    return <>{fallback}</>;
  }

  if (permissions.length > 0 && !canAny(permissions)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default PermissionGuard;