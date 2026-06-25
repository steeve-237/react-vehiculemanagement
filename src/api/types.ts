// src/api/types.ts
// ============================================
// TYPES DE BASE
// ============================================

export interface ApiResponse<T> {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results?: T[];
  data?: T;
  detail?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ============================================
// TYPES UTILISATEUR
// ============================================

export type UserType = 'admin' | 'agent' | 'client' | 'mechanic';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  user_type: UserType;
  user_type_display: string;
  is_verified: boolean;
  profile_picture: string | null;
  total_rentals: number;
  total_purchases: number;
  total_spent: number;
  rating: number;
  is_active: boolean;
  date_joined: string;
  last_login: string | null;
}

// ✅ Interfaces pour la gestion des utilisateurs (API)
export interface AdminCreateUserData {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  user_type: UserType;
  is_active?: boolean;
  is_staff?: boolean;
  is_superuser?: boolean;
}

export interface UpdateUserData {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  user_type?: UserType;
  is_active?: boolean;
}

export interface UserFilters {
  search?: string;
  user_type?: UserType;
  is_active?: boolean;
  is_verified?: boolean;
  is_staff?: boolean;
  limit?: number;
  offset?: number;
  ordering?: string;
}

// ============================================
// TYPES VÉHICULE
// ============================================

export type FuelType = 'essence' | 'diesel' | 'electrique' | 'hybride';
export type TransmissionType = 'manuelle' | 'automatique';
export type VehicleStatus = 'available' | 'rented' | 'reserved' | 'maintenance' | 'sold' | 'unavailable';

export interface Brand {
  id: number;
  name: string;
  logo: string | null;
  country: string;
  description: string;
  vehicle_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string | null;
  parent: number | null;
  parent_name?: string;
  is_active: boolean;
  order: number;
  children_count?: number;
  created_at: string;
  updated_at: string;
}

export interface VehicleModel {
  id: number;
  brand: number;
  brand_name: string;
  category: number | null;
  category_name: string | null;
  name: string;
  year: number;
  engine_size: string;
  horsepower: number | null;
  fuel_type: string;
  vehicles_count?: number;
  created_at: string;
  updated_at: string;
}

// ✅ INTERFACE VÉHICULE COMPLÈTE
export interface Vehicle {
  id: number;
  
  // Relations
  model: number;
  model_name: string;
  brand_name: string;
  category_name: string;
  model_details?: VehicleModel;
  
  // Identification
  license_plate: string;
  color: string;
  
  // Caractéristiques
  mileage: number;
  fuel_type: FuelType;
  transmission: TransmissionType;
  seats: number;
  doors: number;
  
  // Prix
  rental_price_per_day: number;
  rental_price_per_week: number | null;
  rental_price_per_month: number | null;
  sale_price: number | null;
  deposit_amount: number;
  
  // Prix formatés (retournés par l'API)
  rental_price_per_day_formatted?: string;
  rental_price_per_week_formatted?: string | null;
  rental_price_per_month_formatted?: string | null;
  sale_price_formatted?: string | null;
  deposit_amount_formatted?: string;
  
  // Localisation
  location: string;
  
  // Description
  description: string;
  features: string[];
  
  // Statut
  status: VehicleStatus;
  is_available_for_rent: boolean;
  is_available_for_sale: boolean;
  is_available: boolean;
  
  // Visibilité
  is_active: boolean;
  is_featured: boolean;
  
  // Images
  main_image: string | null;
  images: string[];
  
  // Documents
  registration_document: string | null;
  insurance_document: string | null;
  
  // Maintenance
  last_maintenance_date: string | null;
  next_maintenance_date: string | null;
  
  // Statistiques
  rating: number | string;
  average_rating?: number;
  total_reviews?: number;
  total_rentals: number;
  total_revenue: number;
  
  // Nom complet (propriété calculée)
  full_name?: string;
  year?: number;
  
  // Reviews (optionnel, chargé séparément)
  reviews?: Review[];
  
  // Dates
  created_at: string;
  updated_at: string;
}

export interface VehicleFormData {
  model: number;
  license_plate: string;
  color: string;
  mileage: number;
  fuel_type: FuelType;
  transmission: TransmissionType;
  seats: number;
  doors: number;
  rental_price_per_day: number;
  rental_price_per_week?: number | null;
  rental_price_per_month?: number | null;
  sale_price?: number | null;
  deposit_amount: number;
  location: string;
  description?: string;
  features?: string[];
  status?: VehicleStatus;
  is_available_for_rent?: boolean;
  is_available_for_sale?: boolean;
  is_active?: boolean;
  is_featured?: boolean;
  main_image?: File | string | null;
}

export interface VehicleFilters {
  search?: string;
  status?: VehicleStatus;
  brand?: number;
  category?: number;
  minPrice?: number;
  maxPrice?: number;
  fuel_type?: FuelType;
  transmission?: TransmissionType;
  minYear?: number;
  maxYear?: number;
  is_available?: boolean;
  is_featured?: boolean;
  is_active?: boolean;
  ordering?: string;
  limit?: number;
  offset?: number;
}

export interface VehicleStats {
  total: number;
  available: number;
  rented: number;
  reserved: number;
  maintenance: number;
  sold: number;
  unavailable: number;
}

export interface VehicleDetailResponse extends Vehicle {
  model_details?: VehicleModel;
  average_rating?: number;
  total_reviews?: number;
  rental_price_per_day_formatted?: string;
  rental_price_per_week_formatted?: string | null;
  rental_price_per_month_formatted?: string | null;
  sale_price_formatted?: string | null;
  deposit_amount_formatted?: string;
}

export interface VehicleListResponse extends PaginatedResponse<Vehicle> {
  limit?: number;
  offset?: number;
}

// ============================================
// TYPES LOCATION
// ============================================

export type RentalStatus = 'pending' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled' | 'overdue';

export interface Rental {
  id: number;
  user: number;
  user_details: User;
  vehicle: number;
  vehicle_details: Vehicle;
  agent: number | null;
  agent_details: User | null;
  start_date: string;
  end_date: string;
  actual_return_date: string | null;
  pickup_location: string;
  return_location: string;
  price_per_day: number;
  price_per_day_formatted?: string;
  days: number;
  subtotal: number;
  subtotal_formatted?: string;
  tax: number;
  tax_formatted?: string;
  discount: number;
  discount_formatted?: string;
  late_fee: number;
  late_fee_formatted?: string;
  total_price: number;
  total_price_formatted?: string;
  status: RentalStatus;
  status_display: string;
  payment_method: string;
  payment_reference: string;
  is_paid: boolean;
  deposit_paid: boolean;
  deposit_refunded: boolean;
  contract_signed: boolean;
  contract_file: string | null;
  notes: string;
  days_remaining: number;
  is_overdue: boolean;
  created_at: string;
  updated_at: string;
}

// ============================================
// TYPES VENTE
// ============================================

export type SaleStatus = 'pending' | 'negotiation' | 'confirmed' | 'completed' | 'cancelled';

export interface Sale {
  id: number;
  user: number;
  user_details: User;
  vehicle: number;
  vehicle_details: Vehicle;
  agent: number | null;
  agent_details: User | null;
  sale_price: number;
  sale_price_formatted?: string;
  tax: number;
  tax_formatted?: string;
  discount: number;
  discount_formatted?: string;
  total_price: number;
  total_price_formatted?: string;
  status: SaleStatus;
  status_display: string;
  payment_method: string;
  payment_reference: string;
  is_paid: boolean;
  contract_signed: boolean;
  contract_file: string | null;
  delivery_date: string | null;
  notes: string;
  sale_date: string;
  created_at: string;
  updated_at: string;
}

// ============================================
// TYPES SERVICE
// ============================================

export type ServiceType = 'maintenance' | 'repair' | 'inspection' | 'diagnostic' | 'oil_change' | 'tire_change' | 'brake_service' | 'cleaning' | 'other';
export type ServiceStatus = 'pending' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
export type ServicePriority = 'low' | 'normal' | 'high' | 'urgent';

export interface ServiceRequest {
  id: number;
  user: number;
  user_details: User;
  vehicle: number;
  vehicle_details: Vehicle;
  rental: number | null;
  rental_details: Rental | null;
  service_type: ServiceType;
  service_type_display: string;
  description: string;
  priority: ServicePriority;
  priority_display: string;
  status: ServiceStatus;
  status_display: string;
  scheduled_date: string | null;
  completed_date: string | null;
  estimated_cost: number | null;
  estimated_cost_formatted?: string | null;
  actual_cost: number | null;
  actual_cost_formatted?: string | null;
  technician_notes: string;
  user_notes: string;
  created_at: string;
  updated_at: string;
}

// ============================================
// TYPES AVIS
// ============================================

export interface Review {
  id: number;
  user: number;
  user_details: User;
  vehicle: number;
  vehicle_details: Vehicle;
  rental: number | null;
  rental_details: Rental | null;
  rating: number;
  comment: string;
  reply: string;
  reply_date: string | null;
  reply_date_formatted?: string;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
}

// ============================================
// TYPES NOTIFICATION
// ============================================

export type NotificationType = 'account' | 'rental' | 'sale' | 'service' | 'payment' | 'promotion' | 'system' | 'reminder';

export interface Notification {
  id: number;
  user: number;
  user_details: User;
  type: NotificationType;
  type_display: string;
  title: string;
  message: string;
  link: string;
  data: Record<string, any>;
  is_read: boolean;
  is_sent: boolean;
  sent_at: string | null;
  sent_at_formatted?: string;
  read_at: string | null;
  read_at_formatted?: string;
  created_at: string;
}

// ============================================
// TYPES ACTIVITÉ
// ============================================

export type ActionType = 'login' | 'logout' | 'view' | 'create' | 'update' | 'delete' | 'rental' | 'sale' | 'payment';

export interface ActivityLog {
  id: number;
  user: number;
  user_details: User;
  action: ActionType;
  action_display: string;
  model_name: string;
  object_id: number;
  object_repr: string;
  data: Record<string, any>;
  ip_address: string;
  user_agent: string;
  created_at: string;
  created_at_formatted: string;
}

// ============================================
// TYPES STATISTIQUES
// ============================================

export interface RevenueStats {
  period: string;
  total: number;
  rentals: number;
  sales: number;
  services: number;
}

export interface DashboardStats {
  total_users: number;
  total_vehicles: number;
  total_rentals: number;
  total_sales: number;
  active_rentals: number;
  total_revenue: number;
  period_revenue: number;
  previous_period_revenue: number;
  pending_services: number;
  occupation_rate: number;
  period: string;
  start_date: string;
  end_date: string;
  changes: {
    users: number;
    vehicles: number;
    rentals: number;
    sales: number;
    revenue: number;
    services: number;
  };
  recent_activity: ActivityLog[];
  recent_rentals: Rental[];
  popular_vehicles: Vehicle[];
}

// ============================================
// CONSTANTES ET UTILITAIRES
// ============================================

// ✅ Constantes pour les statuts de véhicules
export const VEHICLE_STATUSES: VehicleStatus[] = [
  'available',
  'rented',
  'reserved',
  'maintenance',
  'sold',
  'unavailable'
];

export const VEHICLE_STATUS_LABELS: Record<VehicleStatus, string> = {
  available: '✅ Disponible',
  rented: '🔴 Loué',
  reserved: '🟡 Réservé',
  maintenance: '🔧 Maintenance',
  sold: '💰 Vendu',
  unavailable: '⛔ Indisponible'
};

export const VEHICLE_STATUS_COLORS: Record<VehicleStatus, { bg: string; text: string; border: string }> = {
  available: { 
    bg: 'bg-emerald-50 dark:bg-emerald-950/30', 
    text: 'text-emerald-600 dark:text-emerald-400', 
    border: 'border-emerald-200 dark:border-emerald-800' 
  },
  rented: { 
    bg: 'bg-blue-50 dark:bg-blue-950/30', 
    text: 'text-blue-600 dark:text-blue-400', 
    border: 'border-blue-200 dark:border-blue-800' 
  },
  reserved: { 
    bg: 'bg-amber-50 dark:bg-amber-950/30', 
    text: 'text-amber-600 dark:text-amber-400', 
    border: 'border-amber-200 dark:border-amber-800' 
  },
  maintenance: { 
    bg: 'bg-orange-50 dark:bg-orange-950/30', 
    text: 'text-orange-600 dark:text-orange-400', 
    border: 'border-orange-200 dark:border-orange-800' 
  },
  sold: { 
    bg: 'bg-gray-50 dark:bg-gray-800/50', 
    text: 'text-gray-600 dark:text-gray-400', 
    border: 'border-gray-200 dark:border-gray-700' 
  },
  unavailable: { 
    bg: 'bg-red-50 dark:bg-red-950/30', 
    text: 'text-red-600 dark:text-red-400', 
    border: 'border-red-200 dark:border-red-800' 
  }
};

// ✅ Constantes pour les types de carburant
export const FUEL_TYPES: FuelType[] = ['essence', 'diesel', 'electrique', 'hybride'];
export const FUEL_LABELS: Record<FuelType, string> = {
  essence: 'Essence',
  diesel: 'Diesel',
  electrique: 'Électrique',
  hybride: 'Hybride'
};

export const FUEL_ICONS: Record<FuelType, string> = {
  essence: '⛽',
  diesel: '⛽',
  electrique: '🔌',
  hybride: '⚡'
};

// ✅ Constantes pour les transmissions
export const TRANSMISSION_TYPES: TransmissionType[] = ['manuelle', 'automatique'];
export const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  manuelle: 'Manuelle',
  automatique: 'Automatique'
};

// ✅ Constantes pour les statuts de location
export const RENTAL_STATUSES: RentalStatus[] = [
  'pending',
  'confirmed',
  'ongoing',
  'completed',
  'cancelled',
  'overdue'
];

export const RENTAL_STATUS_LABELS: Record<RentalStatus, string> = {
  pending: '⏳ En attente',
  confirmed: '✅ Confirmée',
  ongoing: '🔄 En cours',
  completed: '✅ Terminée',
  cancelled: '❌ Annulée',
  overdue: '⚠️ En retard'
};

// ✅ Constantes pour les statuts de vente
export const SALE_STATUSES: SaleStatus[] = [
  'pending',
  'negotiation',
  'confirmed',
  'completed',
  'cancelled'
];

export const SALE_STATUS_LABELS: Record<SaleStatus, string> = {
  pending: '⏳ En attente',
  negotiation: '🤝 Négociation',
  confirmed: '✅ Confirmée',
  completed: '✅ Terminée',
  cancelled: '❌ Annulée'
};

// ✅ Constantes pour les types de service
export const SERVICE_TYPES: ServiceType[] = [
  'maintenance',
  'repair',
  'inspection',
  'diagnostic',
  'oil_change',
  'tire_change',
  'brake_service',
  'cleaning',
  'other'
];

export const SERVICE_LABELS: Record<ServiceType, string> = {
  maintenance: '🔧 Maintenance',
  repair: '🔨 Réparation',
  inspection: '🔍 Inspection',
  diagnostic: '💻 Diagnostic',
  oil_change: '🛢️ Vidange',
  tire_change: '🔄 Changement de pneus',
  brake_service: '🛑 Freins',
  cleaning: '🧹 Nettoyage',
  other: '📌 Autre'
};

// ✅ Constantes pour les types de notification
export const NOTIFICATION_TYPES: NotificationType[] = [
  'account',
  'rental',
  'sale',
  'service',
  'payment',
  'promotion',
  'system',
  'reminder'
];

export const NOTIFICATION_LABELS: Record<NotificationType, string> = {
  account: '📝 Compte',
  rental: '🚗 Location',
  sale: '💰 Vente',
  service: '🔧 Service',
  payment: '💳 Paiement',
  promotion: '🎉 Promotion',
  system: '⚙️ Système',
  reminder: '⏰ Rappel'
};

// ✅ Constantes pour les types d'action
export const ACTION_TYPES: ActionType[] = [
  'login',
  'logout',
  'view',
  'create',
  'update',
  'delete',
  'rental',
  'sale',
  'payment'
];

export const ACTION_LABELS: Record<ActionType, string> = {
  login: '🔐 Connexion',
  logout: '🚪 Déconnexion',
  view: '👁️ Visualisation',
  create: '➕ Création',
  update: '✏️ Mise à jour',
  delete: '🗑️ Suppression',
  rental: '🚗 Location',
  sale: '💰 Vente',
  payment: '💳 Paiement'
};

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

// ✅ Formatage des prix (gère null, undefined, string, number)
export const formatPrice = (price: number | string | null | undefined): string => {
  if (price === null || price === undefined) return '0';
  const num = typeof price === 'string' ? parseFloat(price) : price;
  if (isNaN(num)) return '0';
  return num.toLocaleString('fr-FR');
};

// ✅ Formatage des notes (gère null, undefined, string, number)
export const formatRating = (rating: number | string | null | undefined): string => {
  if (rating === null || rating === undefined) return '0.0';
  const num = typeof rating === 'string' ? parseFloat(rating) : rating;
  if (isNaN(num)) return '0.0';
  return num.toFixed(1);
};

// ✅ Vérifier si un véhicule est bien noté (gère null)
export const isHighRated = (rating: number | string | null | undefined): boolean => {
  if (rating === null || rating === undefined) return false;
  const num = typeof rating === 'string' ? parseFloat(rating) : rating;
  if (isNaN(num)) return false;
  return num >= 4.5;
};

// ✅ Obtenir la note en nombre (gère null)
export const getRatingValue = (rating: number | string | null | undefined): number => {
  if (rating === null || rating === undefined) return 0;
  const num = typeof rating === 'string' ? parseFloat(rating) : rating;
  return isNaN(num) ? 0 : num;
};

// ✅ Vérifier si un prix est valide
export const isValidPrice = (price: number | string | null | undefined): boolean => {
  if (price === null || price === undefined) return false;
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return !isNaN(num) && num > 0;
};

// ✅ Obtenir un prix sécurisé
export const getSafePrice = (price: number | string | null | undefined): number => {
  if (price === null || price === undefined) return 0;
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return isNaN(num) ? 0 : num;
};