// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '@/api/client';
import { 
  setUserRole, 
  clearAuthData,
  USER_TYPE_TO_ROLE,
  type UserRole 
} from '@/utils/permissions';
import type { User, UserType } from '@/types';

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  isLoading: boolean;
  login: (username: string, password: string, methode:"email"|"phone") => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<User>;  // ✅ Retourne User
  updateUser: (data: Partial<User>) => Promise<void>;
  refreshUser: () => Promise<void>;
  refreshToken: () => Promise<string | null>;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  user_type?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Rafraîchir le token
  const refreshToken = useCallback(async (): Promise<string | null> => {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      return null;
    }

    try {
      const response = await api.post('/auth/token/refresh/', { refresh: refreshToken });
      const { access } = response as { access: string };
      localStorage.setItem('access_token', access);
      return access;
    } catch (error) {
      console.error('Erreur lors du rafraîchissement du token:', error);
      clearAuthData();
      setUser(null);
      setRole(null);
      return null;
    }
  }, []);

  // Charger l'utilisateur au démarrage
  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      setUser(null);
      setRole(null);
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.get('users/me/');
      const userData = response as User;
      setUser(userData);
      
      const userType = userData.user_type as UserType;
      const userRole = USER_TYPE_TO_ROLE[userType] || 'client';
      setRole(userRole);
      setUserRole(userRole);
      
      localStorage.setItem('user_type', userType);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (error: any) {
      if (error.response?.status === 401) {
        const newToken = await refreshToken();
        if (newToken) {
          try {
            const response = await api.get('users/me/');
            const userData = response as User;
            setUser(userData);
            const userType = userData.user_type as UserType;
            const userRole = USER_TYPE_TO_ROLE[userType] || 'client';
            setRole(userRole);
            setUserRole(userRole);
            localStorage.setItem('user_type', userType);
            localStorage.setItem('user', JSON.stringify(userData));
          } catch (retryError) {
            console.error('Erreur après refresh:', retryError);
            clearAuthData();
            setUser(null);
            setRole(null);
          }
        } else {
          clearAuthData();
          setUser(null);
          setRole(null);
        }
      } else {
        console.error('Erreur chargement utilisateur:', error);
        clearAuthData();
        setUser(null);
        setRole(null);
      }
    } finally {
      setIsLoading(false);
    }
  }, [refreshToken]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (username: string, password: string, methode: "email"|"phone") => {
    try {
      const response = await api.post('auth/token/', {username, password, methode});
      
      const { access, refresh } = response as { access: string; refresh: string };
      
      if (!access || !refresh) {
        console.error('Tokens manquants dans la réponse:', response);
        throw new Error('Réponse du serveur invalide');
      }
      
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      
      await refreshUser();
    } catch (error: any) {
      console.error('Erreur login:', error);
      clearAuthData();
      throw new Error(error.response?.data?.detail || 'Erreur de connexion');
    }
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
    setRole(null);
  };

  // ✅ CORRECTION : Retourne l'utilisateur créé
  const register = async (data: RegisterData): Promise<User> => {
    try {
      const response = await api.post('users/', data);
      return response as User;
    } catch (error: any) {
      console.error('❌ Erreur backend:', error);
      console.error('❌ Données d\'erreur:', error.response?.data);
      
      // ✅ Formatage des erreurs pour le frontend
      const formattedError = formatBackendErrors(error.response?.data);
      throw new Error(formattedError);
    }
  };

  // ✅ Fonction de formatage des erreurs
  const formatBackendErrors = (errorData: any): string => {
    if (!errorData) return "Erreur lors de l'inscription";
    
    // ✅ Si c'est une chaîne simple
    if (typeof errorData === 'string') {
      return errorData;
    }
    
    // ✅ Si c'est un objet avec des champs
    if (typeof errorData === 'object') {
      const messages: string[] = [];
      
      for (const [field, value] of Object.entries(errorData)) {
        if (Array.isArray(value)) {
          // ✅ Pour chaque erreur du champ
          value.forEach((msg: string) => {
            // ✅ Ajouter le nom du champ pour plus de clarté
            const fieldLabel = getFieldLabel(field);
            messages.push(`${fieldLabel}: ${msg}`);
          });
        } else if (typeof value === 'string') {
          const fieldLabel = getFieldLabel(field);
          messages.push(`${fieldLabel}: ${value}`);
        } else if (typeof value === 'object') {
          // ✅ Erreurs imbriquées
          const nestedMessages = formatBackendErrors(value);
          if (nestedMessages) {
            messages.push(nestedMessages);
          }
        }
      }
      
      return messages.join('\n');
    }
    
    return "Erreur lors de l'inscription";
  };

  // ✅ Labels des champs en français
  const getFieldLabel = (field: string): string => {
    const labels: Record<string, string> = {
      'username': "Nom d'utilisateur",
      'email': "Email",
      'password': "Mot de passe",
      'confirm_password': "Confirmation du mot de passe",
      'first_name': "Prénom",
      'last_name': "Nom",
      'phone': "Téléphone",
      'user_type': "Type d'utilisateur",
      'non_field_errors': "Erreur générale",
    };
    return labels[field] || field;
  };

  const updateUser = async (data: Partial<User>): Promise<void> => {
    if (!user) return;
    try {
      const response = await api.patch(`users/${user.id}/`, data);
      const userData = response as User;
      setUser(userData);
      
      if (data.user_type) {
        const newRole = USER_TYPE_TO_ROLE[data.user_type as UserType] || 'client';
        setRole(newRole);
        setUserRole(newRole);
        localStorage.setItem('user_type', data.user_type);
      }
      
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Erreur de mise à jour');
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        role, 
        isLoading, 
        login, 
        logout, 
        register, 
        updateUser,
        refreshUser,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};