// src/api/client.ts
import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

class ApiClient {
  private client: AxiosInstance;
  private isRefreshing = false;
  private refreshSubscribers: ((token: string) => void)[] = [];

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      timeout: 30000,
    });

    // ✅ Intercepteur pour ajouter le token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // ✅ Intercepteur pour gérer les erreurs et rafraîchir le token
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // ✅ Si erreur 401 et que ce n'est pas une tentative de refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
          // ✅ Si c'est déjà une requête de refresh, on rejette
          if (originalRequest.url?.includes('/auth/token/refresh/')) {
            return Promise.reject(error);
          }

          originalRequest._retry = true;

          try {
            // ✅ Obtenir un nouveau token via le refresh
            const newAccessToken = await this.refreshAccessToken();
            
            // ✅ Mettre à jour le token dans localStorage
            localStorage.setItem('access_token', newAccessToken);
            
            // ✅ Réessayer la requête avec le nouveau token
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            // ✅ Si le refresh échoue, déconnecter l'utilisateur
            this.logout();
            return Promise.reject(refreshError);
          }
        }

        // ✅ Gestion du 429 (Too Many Requests)
        if (error.response?.status === 429 && !originalRequest._retry) {
          originalRequest._retry = true;
          const delay = 2000 * (originalRequest._retryCount || 1);
          originalRequest._retryCount = (originalRequest._retryCount || 0) + 1;
          
          if (originalRequest._retryCount <= 3) {
            console.log(`⏳ Rate limit, retry dans ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            return this.client(originalRequest);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // ✅ Méthode pour rafraîchir le token
  private async refreshAccessToken(): Promise<string> {
    const refreshToken = localStorage.getItem('refresh_token');
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    // ✅ Empêcher les appels simultanés de refresh
    if (this.isRefreshing) {
      return new Promise((resolve) => {
        this.refreshSubscribers.push((token) => {
          resolve(token);
        });
      });
    }

    this.isRefreshing = true;

    try {
      const response = await axios.post(`${API_URL}/auth/token/refresh/`, {
        refresh: refreshToken,
      });

      const { access } = response.data;
      
      // ✅ Notifier tous les subscribers
      this.refreshSubscribers.forEach(callback => callback(access));
      this.refreshSubscribers = [];
      
      return access;
    } catch (error) {
      // ✅ En cas d'erreur, vider les subscribers et propager l'erreur
      this.refreshSubscribers = [];
      throw error;
    } finally {
      this.isRefreshing = false;
    }
  }

  // ✅ Déconnexion
  private logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_type');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  // Méthodes génériques
  get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.client.get(url, config).then((res) => res.data);
  }

  post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.client.post(url, data, config).then((res) => res.data);
  }

  put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.client.put(url, data, config).then((res) => res.data);
  }

  patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.client.patch(url, data, config).then((res) => res.data);
  }

  delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.client.delete(url, config).then((res) => res.data);
  }
}

export const api = new ApiClient();
export default api;