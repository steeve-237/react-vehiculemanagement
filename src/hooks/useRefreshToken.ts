// src/hooks/useRefreshToken.ts
import { useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export const useRefreshToken = () => {
  const { refreshToken, logout } = useAuth();

  const refresh = useCallback(async () => {
    try {
      const newToken = await refreshToken();
      if (newToken) {
        return newToken;
      } else {
        logout();
        return null;
      }
    } catch (error) {
      console.error('Erreur de refresh:', error);
      logout();
      return null;
    }
  }, [refreshToken, logout]);

  return { refresh };
};