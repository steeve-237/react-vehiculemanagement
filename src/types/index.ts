// ============================================
// TYPES PARTAGÉS
// ============================================

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
  total_pages?: number;
  current_page?: number;
  page_size?: number;
}

export interface ApiError {
  detail?: string;
  message?: string;
  errors?: Record<string, string[]>;
  status?: number;
}

export interface SelectOption {
  value: string | number;
  label: string;
}

// ============================================
// TYPES UTILISATEUR
// ============================================

export type UserType = 'admin' | 'agent' | 'client' | 'mechanic' |'superuser';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone: string;
  address?: string;
  city?: string;
  country?: string;
  user_type: UserType;
  user_type_display?: string;
  is_verified: boolean;
  is_active: boolean;
  is_staff?: boolean;
  profile_picture: string | null;
  total_rentals: number;
  total_purchases?: number;
  total_spent: string;
  rating: number;
  reviews_count?: number;
  language?: string;
  email_notifications?: boolean;
  sms_notifications?: boolean;
  last_login?: string;
  date_joined?: string;
  created_at?: string;
  updated_at?: string;
}

export interface UserStats {
  total_rentals: number;
  active_rentals: number;
  completed_rentals: number;
  total_spent: string;
  average_rating: number;
  total_reviews: number;
  member_since: string;
}

export interface UserFilters {
  search?: string;
  user_type?: UserType;
  is_verified?: boolean;
  is_active?: boolean;
  is_staff?: boolean;
  total_rentals_gte?: number;
  total_rentals_lte?: number;
  total_spent_gte?: number;
  total_spent_lte?: number;
  rating_gte?: number;
  rating_lte?: number;
  created_at_gte?: string;
  created_at_lte?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
}

// ============================================
// TYPES MARQUE
// ============================================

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

// ============================================
// TYPES CATÉGORIE
// ============================================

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

// ============================================
// TYPES MODÈLE DE VÉHICULE
// ============================================

export type FuelType = 'essence' | 'diesel' | 'electrique' | 'hybride';
export type TransmissionType = 'manuelle' | 'automatique';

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
  fuel_type: FuelType;
  vehicles_count?: number;
  created_at: string;
  updated_at: string;
}

// ============================================
// TYPES VÉHICULE
// ============================================

export type VehicleStatus = 
  | 'available' 
  | 'rented' 
  | 'reserved' 
  | 'maintenance' 
  | 'sold' 
  | 'unavailable';

export interface Vehicle {
  id: number;
  model: number;
  model_name: string;
  model_details?: VehicleModel;
  brand_name: string;
  category_name: string;
  license_plate: string;
  color: string;
  mileage: number;
  fuel_type: FuelType;
  transmission: TransmissionType;
  seats: number;
  doors: number;
  rental_price_per_day: string;
  rental_price_per_day_formatted: string;
  rental_price_per_week: string | null;
  rental_price_per_week_formatted: string | null;
  rental_price_per_month: string | null;
  rental_price_per_month_formatted: string | null;
  sale_price: string | null;
  sale_price_formatted: string | null;
  deposit_amount: string;
  deposit_amount_formatted: string;
  location: string;
  description: string;
  features: string[];
  status: VehicleStatus;
  status_display?: string;
  is_available_for_rent: boolean;
  is_available_for_sale: boolean;
  main_image: string | null;
  images: string[];
  registration_document?: string | null;
  insurance_document?: string | null;
  last_maintenance_date?: string | null;
  next_maintenance_date?: string | null;
  is_active: boolean;
  is_featured: boolean;
  is_available: boolean;
  average_rating: number;
  total_reviews: number;
  total_rentals?: number;
  total_revenue?: string;
  created_at: string;
  updated_at: string;
}

export interface VehicleFilters {
  search?: string;
  brand?: number;
  brand_name?: string;
  model?: number;
  model_name?: string;
  category?: number;
  color?: string;
  fuel_type?: FuelType;
  transmission?: TransmissionType;
  seats?: number;
  seats_min?: number;
  seats_max?: number;
  mileage_min?: number;
  mileage_max?: number;
  rental_price_min?: number;
  rental_price_max?: number;
  rental_price_per_day_gte?: number;
  rental_price_per_day_lte?: number;
  sale_price_min?: number;
  sale_price_max?: number;
  sale_price_isnull?: boolean;
  location?: string;
  status?: VehicleStatus;
  is_available_for_rent?: boolean;
  is_available_for_sale?: boolean;
  is_active?: boolean;
  is_featured?: boolean;
  rating_gte?: number;
  rating_lte?: number;
  available_from?: string;
  available_to?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
}

// ============================================
// TYPES LOCATION
// ============================================

export type RentalStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'ongoing' 
  | 'completed' 
  | 'cancelled' 
  | 'overdue';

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
  price_per_day: string;
  price_per_day_formatted: string;
  days: number;
  subtotal: string;
  subtotal_formatted: string;
  tax: string;
  tax_formatted: string;
  discount: string;
  discount_formatted: string;
  late_fee: string;
  late_fee_formatted: string;
  total_price: string;
  total_price_formatted: string;
  status: RentalStatus;
  status_display: string;
  payment_method: string | null;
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

export interface RentalCreate {
  vehicle: number;
  start_date: string;
  end_date: string;
  pickup_location: string;
  return_location: string;
  notes?: string;
  price_per_day?: number;
  payment_method?: string;
  deposit_paid?: boolean;
  contract_signed?: boolean;
}

export interface RentalFilters {
  user?: number;
  user_name?: string;
  vehicle?: number;
  vehicle_name?: string;
  agent?: number;
  agent_isnull?: boolean;
  status?: RentalStatus;
  is_paid?: boolean;
  deposit_paid?: boolean;
  deposit_refunded?: boolean;
  start_date_from?: string;
  start_date_to?: string;
  end_date_from?: string;
  end_date_to?: string;
  price_min?: number;
  price_max?: number;
  days_min?: number;
  days_max?: number;
  is_overdue?: boolean;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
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
  sale_price: string;
  sale_price_formatted: string;
  tax: string;
  tax_formatted: string;
  discount: string;
  discount_formatted: string;
  total_price: string;
  total_price_formatted: string;
  status: SaleStatus;
  status_display: string;
  payment_method: string | null;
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

export interface SaleCreate {
  vehicle: number;
  sale_price: number;
  payment_method?: string;
  notes?: string;
  tax?: number;
  discount?: number;
  delivery_date?: string;
}

export interface SaleFilters {
  user?: number;
  user_name?: string;
  vehicle?: number;
  vehicle_name?: string;
  agent?: number;
  agent_isnull?: boolean;
  status?: SaleStatus;
  is_paid?: boolean;
  contract_signed?: boolean;
  price_min?: number;
  price_max?: number;
  sale_date_from?: string;
  sale_date_to?: string;
  delivery_date_from?: string;
  delivery_date_to?: string;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
}

// ============================================
// TYPES SERVICE
// ============================================

export type ServiceType = 
  | 'maintenance' 
  | 'repair' 
  | 'inspection' 
  | 'diagnostic' 
  | 'oil_change' 
  | 'tire_change' 
  | 'brake_service' 
  | 'cleaning' 
  | 'other';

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
  estimated_cost: string | null;
  estimated_cost_formatted: string | null;
  actual_cost: string | null;
  actual_cost_formatted: string | null;
  technician_notes: string;
  user_notes: string;
  created_at: string;
  updated_at: string;
}

export interface ServiceRequestCreate {
  vehicle: number;
  service_type: ServiceType;
  description: string;
  priority?: ServicePriority;
  scheduled_date?: string;
  rental?: number;
}

export interface ServiceRequestFilters {
  user?: number;
  user_name?: string;
  vehicle?: number;
  vehicle_name?: string;
  rental?: number;
  service_type?: ServiceType;
  status?: ServiceStatus;
  priority?: ServicePriority;
  scheduled_date_from?: string;
  scheduled_date_to?: string;
  cost_min?: number;
  cost_max?: number;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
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
  reply: string | null;
  reply_date: string | null;
  reply_date_formatted: string | null;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
}

export interface ReviewCreate {
  vehicle: number;
  rating: number;
  comment?: string;
  rental?: number;
}

export interface ReviewFilters {
  user?: number;
  user_name?: string;
  vehicle?: number;
  vehicle_name?: string;
  rental?: number;
  rating?: number;
  rating_min?: number;
  rating_max?: number;
  is_approved?: boolean;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
}

// ============================================
// TYPES NOTIFICATION
// ============================================

export type NotificationType = 
  | 'account' 
  | 'rental' 
  | 'sale' 
  | 'service' 
  | 'payment' 
  | 'promotion' 
  | 'system' 
  | 'reminder';

export interface Notification {
  id: number;
  user: number;
  user_details: User;
  type: NotificationType;
  type_display: string;
  title: string;
  message: string;
  link: string;
  data: Record<string, unknown>;
  is_read: boolean;
  is_sent: boolean;
  sent_at: string | null;
  sent_at_formatted: string | null;
  read_at: string | null;
  read_at_formatted: string | null;
  created_at: string;
}

export interface NotificationCreate {
  user: number;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  data?: Record<string, unknown>;
}

export interface NotificationFilters {
  user?: number;
  type?: NotificationType;
  is_read?: boolean;
  is_sent?: boolean;
  created_after?: string;
  created_before?: string;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
}

// ============================================
// TYPES TABLEAU DE BORD
// ============================================

export interface DashboardStats {
  total_users: number;
  total_vehicles: number;
  total_rentals: number;
  total_sales: number;
  active_rentals: number;
  total_revenue: string;
  monthly_revenue: string;
  pending_services: number;
  recent_activity: ActivityLog[];
  recent_rentals: Rental[];
  popular_vehicles: Vehicle[];
}

export interface RevenueStats {
  period: string;
  total: string;
  rentals: string;
  sales: string;
  services: string;
}

// ============================================
// TYPES ACTIVITÉ
// ============================================

export type ActivityAction = 
  | 'login' 
  | 'logout' 
  | 'view' 
  | 'create' 
  | 'update' 
  | 'delete' 
  | 'rental' 
  | 'sale' 
  | 'payment';

export interface ActivityLog {
  id: number;
  user: User;
  action: ActivityAction;
  action_display: string;
  model_name: string;
  object_id: number;
  object_repr: string;
  data: Record<string, unknown>;
  ip_address: string | null;
  user_agent: string;
  created_at: string;
  created_at_formatted: string;
}

// ============================================
// TYPES AUTH
// ============================================

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  confirm_password: string;
  first_name: string;
  last_name: string;
  phone?: string;
  user_type?: 'client' | 'agent';
}

export interface LoginResponse {
  access: string;
  refresh: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ============================================
// TYPES UTILITAIRES
// ============================================

export type StatusColor = 
  | 'green' 
  | 'yellow' 
  | 'red' 
  | 'blue' 
  | 'purple' 
  | 'orange' 
  | 'gray';

export interface StatusConfig {
  value: string;
  label: string;
  color: StatusColor;
  icon?: string;
}

export type DateRange = {
  start: string;
  end: string;
};

export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: string;
  direction: SortDirection;
}

export interface FilterConfig {
  field: string;
  value: string | number | boolean | null;
  operator?: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains' | 'icontains' | 'isnull';
}