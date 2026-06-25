import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency: string = 'XAF'): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function formatDateShort(date: string | Date): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    // Véhicules
    available: 'success',
    rented: 'warning',
    reserved: 'info',
    maintenance: 'danger',
    sold: 'gray',
    unavailable: 'gray',
    
    // Locations
    pending: 'warning',
    confirmed: 'info',
    ongoing: 'primary',
    completed: 'success',
    cancelled: 'danger',
    overdue: 'danger',
    
    // Ventes
    negotiation: 'warning',
    
    // Services
    scheduled: 'info',
    in_progress: 'primary',
  };
  return colors[status] || 'gray';
}

export function getStatusLabel(status: string, t: (key: string) => string): string {
  const labels: Record<string, string> = {
    // Véhicules
    available: t('vehicle.status.available'),
    rented: t('vehicle.status.rented'),
    reserved: t('vehicle.status.reserved'),
    maintenance: t('vehicle.status.maintenance'),
    sold: t('vehicle.status.sold'),
    unavailable: t('vehicle.status.unavailable'),
    
    // Locations
    pending: t('rental.status.pending'),
    confirmed: t('rental.status.confirmed'),
    ongoing: t('rental.status.ongoing'),
    completed: t('rental.status.completed'),
    cancelled: t('rental.status.cancelled'),
    overdue: t('rental.status.overdue'),
    
    // Ventes
    negotiation: t('sale.status.negotiation'),
    
    // Services
    scheduled: t('service.status.scheduled'),
    in_progress: t('service.status.in_progress'),
  };
  return labels[status] || status;
}

export function truncateText(text: string, maxLength: number = 50): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
}

export function getRandomColor(): string {
  const colors = [
    'red', 'orange', 'amber', 'yellow', 'lime', 'green',
    'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo',
    'violet', 'purple', 'fuchsia', 'pink', 'rose'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}