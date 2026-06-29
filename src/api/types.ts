// src/api/types.ts
// ============================================================
// TYPES DE BASE
// ============================================================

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

// ============================================================
// TYPES UTILISATEUR
// ============================================================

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

// ============================================================
// TYPES VÉHICULE
// ============================================================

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

export interface Vehicle {
  id: number;
  model: number;
  model_name: string;
  brand_name: string;
  category_name: string;
  model_details?: VehicleModel;
  license_plate: string;
  color: string;
  mileage: number;
  fuel_type: FuelType;
  transmission: TransmissionType;
  seats: number;
  doors: number;
  rental_price_per_day: number;
  rental_price_per_week: number | null;
  rental_price_per_month: number | null;
  sale_price: number | null;
  deposit_amount: number;
  rental_price_per_day_formatted?: string;
  rental_price_per_week_formatted?: string | null;
  rental_price_per_month_formatted?: string | null;
  sale_price_formatted?: string | null;
  deposit_amount_formatted?: string;
  location: string;
  description: string;
  features: string[];
  status: VehicleStatus;
  is_available_for_rent: boolean;
  is_available_for_sale: boolean;
  is_available: boolean;
  is_active: boolean;
  is_featured: boolean;
  main_image: string | null;
  images: string[];
  registration_document: string | null;
  insurance_document: string | null;
  last_maintenance_date: string | null;
  next_maintenance_date: string | null;
  rating: number | string;
  average_rating?: number;
  total_reviews?: number;
  total_rentals: number;
  total_revenue: number;
  full_name?: string;
  year?: number;
  reviews?: Review[];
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
}

export interface VehicleListResponse extends PaginatedResponse<Vehicle> {
  limit?: number;
  offset?: number;
}

// ============================================================
// TYPES LOCATION
// ============================================================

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

// ============================================================
// TYPES VENTE
// ============================================================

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

// ============================================================
// TYPES SERVICE
// ============================================================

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

// ============================================================
// TYPES AVIS
// ============================================================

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

// ============================================================
// TYPES NOTIFICATION
// ============================================================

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

// ============================================================
// TYPES ACTIVITÉ
// ============================================================

export type ActionType = 
  | 'login' | 'logout' | 'view'
  | 'create' | 'update' | 'delete'
  | 'rental' | 'sale' | 'payment'
  | 'request' | 'approve' | 'reject'
  | 'create_user' | 'update_user' | 'delete_user'
  | 'create_vehicle' | 'update_vehicle' | 'delete_vehicle'
  | 'create_rental' | 'update_rental' | 'confirm_rental' | 'cancel_rental'
  | 'create_sale' | 'confirm_sale'
  | 'create_request' | 'update_request' | 'approve_request' | 'reject_request'
  | 'create_service' | 'complete_service';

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
  updated_at?: string;
}

export interface ActivityLogFilters {
  user?: number;
  action?: ActionType;
  model_name?: string;
  limit?: number;
  offset?: number;
  ordering?: string;
  search?: string;
}

// ============================================================
// TYPES DEMANDES CLIENTS
// ============================================================

export type RequestType = 'rental' | 'purchase' | 'sell';
export type RequestStatus = 'pending' | 'in_review' | 'meeting_required' | 'approved' | 'rejected' | 'completed';

export interface ClientRequest {
  id: number;
  user: number;
  user_details: User;
  vehicle: number;
  vehicle_details: Vehicle;
  agent: number | null;
  agent_details: User | null;
  request_type: RequestType;
  request_type_display: string;
  status: RequestStatus;
  status_display: string;
  status_color: string;
  full_name: string;
  phone: string;
  email: string;
  identity_number: string;
  address: string;
  additional_info: Record<string, any>;
  documents: string[];
  rejection_reason: string;
  meeting_scheduled_at: string | null;
  meeting_notes: string;
  comments: RequestComment[];
  history: RequestHistory[];
  created_at: string;
  updated_at: string;
}

export interface RequestComment {
  id: number;
  request: number;
  user: number;
  user_name: string;
  user_avatar: string | null;
  content: string;
  is_internal: boolean;
  created_at: string;
}

export interface RequestHistory {
  id: number;
  request: number;
  user: number;
  user_name: string;
  status_from: RequestStatus;
  status_from_display: string;
  status_to: RequestStatus;
  status_to_display: string;
  comment: string;
  created_at: string;
}

export interface RequestFilters {
  request_type?: RequestType | 'all';
  status?: RequestStatus | 'all';
  user?: number;
  vehicle?: number;
  agent?: number;
  search?: string;
  created_after?: string;
  created_before?: string;
  limit?: number;
  offset?: number;
  ordering?: string;
}

export interface CreateRequestData {
  vehicle: number;
  request_type: RequestType;
  full_name: string;
  phone: string;
  email: string;
  identity_number: string;
  address: string;
  additional_info?: Record<string, any>;
  documents?: string[];
}

export interface UpdateRequestData {
  status?: RequestStatus;
  agent?: number;
  rejection_reason?: string;
  meeting_scheduled_at?: string;
  meeting_notes?: string;
  additional_info?: Record<string, any>;
  documents?: string[];
}

export interface RequestStats {
  total: number;
  pending: number;
  in_review: number;
  meeting_required: number;
  approved: number;
  rejected: number;
  completed: number;
  by_type: Record<RequestType, number>;
}

// ============================================================
// TYPES STATISTIQUES DASHBOARD
// ============================================================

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

// ============================================================
// CONFIGURATION DES ACTIVITÉS
// ============================================================

export const ACTIVITY_CONFIG: Record<ActionType, {
  icon: string;
  color: string;
  bgColor: string;
  label: string;
  route: (id: number) => string;
}> = {
  login: {
    icon: 'LogIn',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Connexion',
    route: (id) => `/users/${id}`,
  },
  logout: {
    icon: 'LogOut',
    color: 'text-gray-500',
    bgColor: 'bg-gray-50 dark:bg-gray-800/30',
    label: 'Déconnexion',
    route: (id) => `/users/${id}`,
  },
  view: {
    icon: 'Eye',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    label: 'Visualisation',
    route: () => '#',
  },
  create: {
    icon: 'Plus',
    color: 'text-green-500',
    bgColor: 'bg-green-50 dark:bg-green-950/30',
    label: 'Création',
    route: () => '#',
  },
  update: {
    icon: 'Edit',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    label: 'Modification',
    route: () => '#',
  },
  delete: {
    icon: 'Trash2',
    color: 'text-red-500',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    label: 'Suppression',
    route: () => '#',
  },
  rental: {
    icon: 'Calendar',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    label: 'Location',
    route: (id) => `/rentals/${id}`,
  },
  sale: {
    icon: 'ShoppingCart',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Vente',
    route: (id) => `/sales/${id}`,
  },
  payment: {
    icon: 'CreditCard',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    label: 'Paiement',
    route: () => '#',
  },
  request: {
    icon: 'FileText',
    color: 'text-purple-500',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    label: 'Demande',
    route: (id) => `/requests/${id}`,
  },
  approve: {
    icon: 'CheckCircle',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Approbation',
    route: (id) => `/requests/${id}`,
  },
  reject: {
    icon: 'XCircle',
    color: 'text-red-500',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    label: 'Rejet',
    route: (id) => `/requests/${id}`,
  },
  create_user: {
    icon: 'UserPlus',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    label: 'Création utilisateur',
    route: (id) => `/users/${id}`,
  },
  update_user: {
    icon: 'UserCog',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    label: 'Modification utilisateur',
    route: (id) => `/users/${id}`,
  },
  delete_user: {
    icon: 'UserX',
    color: 'text-red-500',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    label: 'Suppression utilisateur',
    route: (id) => `/users/${id}`,
  },
  create_vehicle: {
    icon: 'Car',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    label: 'Création véhicule',
    route: (id) => `/vehicles/${id}`,
  },
  update_vehicle: {
    icon: 'Car',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    label: 'Modification véhicule',
    route: (id) => `/vehicles/${id}`,
  },
  delete_vehicle: {
    icon: 'Car',
    color: 'text-red-500',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    label: 'Suppression véhicule',
    route: (id) => `/vehicles/${id}`,
  },
  create_rental: {
    icon: 'CalendarPlus',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    label: 'Nouvelle location',
    route: (id) => `/rentals/${id}`,
  },
  update_rental: {
    icon: 'Calendar',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50 dark:bg-orange-950/30',
    label: 'Modification location',
    route: (id) => `/rentals/${id}`,
  },
  confirm_rental: {
    icon: 'CalendarCheck',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Location confirmée',
    route: (id) => `/rentals/${id}`,
  },
  cancel_rental: {
    icon: 'CalendarX',
    color: 'text-red-500',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    label: 'Location annulée',
    route: (id) => `/rentals/${id}`,
  },
  create_sale: {
    icon: 'ShoppingCart',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Nouvelle vente',
    route: (id) => `/sales/${id}`,
  },
  confirm_sale: {
    icon: 'ShoppingBag',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Vente confirmée',
    route: (id) => `/sales/${id}`,
  },
  create_request: {
    icon: 'FilePlus',
    color: 'text-purple-500',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    label: 'Nouvelle demande',
    route: (id) => `/requests/${id}`,
  },
  update_request: {
    icon: 'FileEdit',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    label: 'Modification demande',
    route: (id) => `/requests/${id}`,
  },
  approve_request: {
    icon: 'FileCheck',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Demande approuvée',
    route: (id) => `/requests/${id}`,
  },
  reject_request: {
    icon: 'FileX',
    color: 'text-red-500',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    label: 'Demande rejetée',
    route: (id) => `/requests/${id}`,
  },
  create_service: {
    icon: 'Wrench',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50 dark:bg-orange-950/30',
    label: 'Nouveau service',
    route: (id) => `/services/${id}`,
  },
  complete_service: {
    icon: 'CheckCircle',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    label: 'Service terminé',
    route: (id) => `/services/${id}`,
  },
};

// ============================================================
// CONSTANTES MÉTIER
// ============================================================

// ✅ Statuts véhicules
export const VEHICLE_STATUSES: VehicleStatus[] = [
  'available', 'rented', 'reserved', 'maintenance', 'sold', 'unavailable'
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
  available: { bg: 'bg-emerald-50 dark:bg-emerald-950/30', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800' },
  rented: { bg: 'bg-blue-50 dark:bg-blue-950/30', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800' },
  reserved: { bg: 'bg-amber-50 dark:bg-amber-950/30', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800' },
  maintenance: { bg: 'bg-orange-50 dark:bg-orange-950/30', text: 'text-orange-600 dark:text-orange-400', border: 'border-orange-200 dark:border-orange-800' },
  sold: { bg: 'bg-gray-50 dark:bg-gray-800/50', text: 'text-gray-600 dark:text-gray-400', border: 'border-gray-200 dark:border-gray-700' },
  unavailable: { bg: 'bg-red-50 dark:bg-red-950/30', text: 'text-red-600 dark:text-red-400', border: 'border-red-200 dark:border-red-800' }
};

// ✅ Carburants
export const FUEL_TYPES: FuelType[] = ['essence', 'diesel', 'electrique', 'hybride'];
export const FUEL_LABELS: Record<FuelType, string> = {
  essence: 'Essence',
  diesel: 'Diesel',
  electrique: 'Électrique',
  hybride: 'Hybride'
};

// ✅ Transmissions
export const TRANSMISSION_TYPES: TransmissionType[] = ['manuelle', 'automatique'];
export const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  manuelle: 'Manuelle',
  automatique: 'Automatique'
};

// ✅ Statuts location
export const RENTAL_STATUSES: RentalStatus[] = [
  'pending', 'confirmed', 'ongoing', 'completed', 'cancelled', 'overdue'
];

export const RENTAL_STATUS_LABELS: Record<RentalStatus, string> = {
  pending: '⏳ En attente',
  confirmed: '✅ Confirmée',
  ongoing: '🔄 En cours',
  completed: '✅ Terminée',
  cancelled: '❌ Annulée',
  overdue: '⚠️ En retard'
};

// ✅ Statuts vente
export const SALE_STATUSES: SaleStatus[] = [
  'pending', 'negotiation', 'confirmed', 'completed', 'cancelled'
];

export const SALE_STATUS_LABELS: Record<SaleStatus, string> = {
  pending: '⏳ En attente',
  negotiation: '🤝 Négociation',
  confirmed: '✅ Confirmée',
  completed: '✅ Terminée',
  cancelled: '❌ Annulée'
};

// ✅ Types de service
export const SERVICE_TYPES: ServiceType[] = [
  'maintenance', 'repair', 'inspection', 'diagnostic',
  'oil_change', 'tire_change', 'brake_service', 'cleaning', 'other'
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

// ✅ Types de notification
export const NOTIFICATION_TYPES: NotificationType[] = [
  'account', 'rental', 'sale', 'service', 'payment', 'promotion', 'system', 'reminder'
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

// ============================================================
// FONCTIONS UTILITAIRES
// ============================================================

export const formatPrice = (price: number | string | null | undefined): string => {
  if (price === null || price === undefined) return '0';
  const num = typeof price === 'string' ? parseFloat(price) : price;
  if (isNaN(num)) return '0';
  return num.toLocaleString('fr-FR');
};

export const formatRating = (rating: number | string | null | undefined): string => {
  if (rating === null || rating === undefined) return '0.0';
  const num = typeof rating === 'string' ? parseFloat(rating) : rating;
  if (isNaN(num)) return '0.0';
  return num.toFixed(1);
};

export const isHighRated = (rating: number | string | null | undefined): boolean => {
  if (rating === null || rating === undefined) return false;
  const num = typeof rating === 'string' ? parseFloat(rating) : rating;
  if (isNaN(num)) return false;
  return num >= 4.5;
};

export const getRatingValue = (rating: number | string | null | undefined): number => {
  if (rating === null || rating === undefined) return 0;
  const num = typeof rating === 'string' ? parseFloat(rating) : rating;
  return isNaN(num) ? 0 : num;
};

export const isValidPrice = (price: number | string | null | undefined): boolean => {
  if (price === null || price === undefined) return false;
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return !isNaN(num) && num > 0;
};

export const getSafePrice = (price: number | string | null | undefined): number => {
  if (price === null || price === undefined) return 0;
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return isNaN(num) ? 0 : num;
};