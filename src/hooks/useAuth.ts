import { useAuth as useAuthContext } from '@/contexts/AuthContext';

// Hook simplifié pour utiliser l'authentification
export const useAuth = () => {
  return useAuthContext();
};

export default useAuth;