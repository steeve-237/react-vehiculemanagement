import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Car, 
  Star, 
  MapPin, 
  Gauge, 
  Fuel, 
  CalendarDays,
  Heart,
  Eye,
  Edit,
  Trash2,
  ChevronRight,
  Clock,
  TrendingUp,
  Shield,
  Sparkles,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Vehicle } from '@/api/types';
import { useNavigate } from 'react-router-dom';
import { usePermissions } from '@/hooks/usePermissions';
import { PermissionGuard } from '@/components/auth/PermissionGuard';

interface VehicleCardProps {
  vehicle: Vehicle;
  onDelete?: (id: number) => void;
  onEdit?: (id: number) => void;
  onView?: (id: number) => void;
  onClick?: (vehicle: Vehicle) => void;
  variant?: 'grid' | 'list' | 'compact';
  showActions?: boolean;
  showStats?: boolean;
  className?: string;
  animate?: boolean;
  index?: number;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onDelete,
  onEdit,
  onView,
  onClick,
  variant = 'grid',
  showActions = true,
  showStats = true,
  className = '',
  animate = true,
  index = 0,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { can } = usePermissions();
  const [isHovered, setIsHovered] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isLiked, setIsLiked] = useState(vehicle.is_featured || false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // ✅ Détection mobile
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ============================================
  // FORMATTEURS
  // ============================================
  const formatPrice = (price: string | number) => {
    const num = typeof price === 'string' ? parseFloat(price) : price;
    return num?.toLocaleString('fr-FR') || '0';
  };

  const formatRating = (rating: string | number) => {
    const num = typeof rating === 'string' ? parseFloat(rating) : rating;
    return num?.toFixed(1) || '0.0';
  };

  // ============================================
  // STATUS - CORRIGÉ avec les bonnes variantes
  // ============================================
  const getStatusBadge = () => {
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'; icon: React.ReactNode }> = {
      available: { label: t('vehicles.status.available') || 'Disponible', variant: 'success', icon: <Sparkles className="h-3 w-3" /> },
      rented: { label: t('vehicles.status.rented') || 'Loué', variant: 'warning', icon: <Clock className="h-3 w-3" /> },
      reserved: { label: t('vehicles.status.reserved') || 'Réservé', variant: 'default', icon: <Shield className="h-3 w-3" /> },
      maintenance: { label: t('vehicles.status.maintenance') || 'En maintenance', variant: 'destructive', icon: <Shield className="h-3 w-3" /> },
      sold: { label: t('vehicles.status.sold') || 'Vendu', variant: 'secondary', icon: <TrendingUp className="h-3 w-3" /> },
      unavailable: { label: t('vehicles.status.unavailable') || 'Indisponible', variant: 'outline', icon: <Shield className="h-3 w-3" /> },
    };
    return statusMap[vehicle.status?.toLowerCase()] || { 
      label: vehicle.status || t('vehicleCard.unknown') || 'Inconnu', 
      variant: 'secondary',
      icon: null 
    };
  };

  const status = getStatusBadge();
  const rating = formatRating(vehicle.rating);
  const isHighRated = parseFloat(rating) >= 4.5;

  // ============================================
  // NAVIGATION - CLIC SUR LA CARTE
  // ============================================
  const handleCardClick = () => {
    if (onClick) {
      onClick(vehicle);
    } else {
      navigate(`/vehicles/${vehicle.id}`);
    }
  };

  const handleView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onView) {
      onView(vehicle.id);
    } else {
      navigate(`/vehicles/${vehicle.id}`);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onEdit) onEdit(vehicle.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDelete) onDelete(vehicle.id);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  // ============================================
  // MODE COMPACT (MOBILE)
  // ============================================
  if (variant === 'compact' || (isMobile && variant === 'grid')) {
    return (
      <div
        className={cn(
          "group flex items-center gap-3 p-3 rounded-xl transition-all duration-300",
          "active:scale-[0.98] active:bg-muted/70",
          "hover:bg-muted/50 cursor-pointer",
          "border border-transparent hover:border-primary-200/50",
          "touch-manipulation",
          animate && "animate-fadeIn",
          className
        )}
        style={{ animationDelay: `${index * 50}ms` }}
        onClick={handleCardClick}
      >
        {/* Image miniature */}
        <div className="relative flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden bg-muted">
          {vehicle.main_image ? (
            <img 
              src={vehicle.main_image} 
              alt={vehicle.full_name} 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <Car className="w-6 h-6 text-muted-foreground/30 absolute inset-0 m-auto" />
          )}
          {isHighRated && (
            <div className="absolute -top-1 -right-1">
              <div className="flex items-center gap-0.5 px-1 py-0.5 rounded-full bg-amber-400/90 text-[8px] font-bold text-white shadow-lg">
                <Star className="h-2 w-2 fill-white" />
                {rating}
              </div>
            </div>
          )}
        </div>

        {/* Infos */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-medium truncate">{vehicle.full_name}</p>
            {vehicle.is_featured && (
              <Sparkles className="h-3 w-3 text-amber-400 fill-amber-400 flex-shrink-0" />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-0.5">
              <MapPin className="h-2.5 w-2.5" />
              {vehicle.location || t('vehicleCard.na') || 'N/A'}
            </span>
            <span className="text-muted-foreground/20">•</span>
            <span className="font-medium text-primary">
              {formatPrice(vehicle.rental_price_per_day)} FCFA
            </span>
          </div>
        </div>

        <Badge variant={status.variant as 'default' | 'secondary' | 'destructive' | 'outline'} className="text-[10px] px-1.5 py-0.5 flex-shrink-0">
          {status.icon}
          {status.label}
        </Badge>
      </div>
    );
  }

  // ============================================
  // MODE LISTE (TABLETTE/DESKTOP)
  // ============================================
  if (variant === 'list') {
    return (
      <div
        className={cn(
          "group relative flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-300",
          "hover:bg-gradient-to-r hover:from-primary-50/50 hover:to-transparent",
          "active:scale-[0.99] active:bg-muted/50",
          "hover:scale-[1.01] hover:shadow-lg",
          "border border-transparent hover:border-primary-200/50 dark:hover:border-primary-800/50",
          "cursor-pointer touch-manipulation",
          animate && "animate-slideIn",
          className
        )}
        style={{ animationDelay: `${index * 50}ms` }}
        onClick={handleCardClick}
      >
        {/* Indicateur */}
        <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary-500 to-violet-500 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Image */}
        <div className="relative flex-shrink-0 w-full sm:w-24 h-48 sm:h-24 rounded-xl overflow-hidden bg-gradient-to-br from-muted to-muted/50">
          {vehicle.main_image ? (
            <>
              {!isImageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted animate-pulse" />
              )}
              <img
                src={vehicle.main_image}
                alt={vehicle.full_name}
                className={cn(
                  "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                  isImageLoaded ? 'opacity-100' : 'opacity-0'
                )}
                onLoad={() => setIsImageLoaded(true)}
                loading="lazy"
              />
            </>
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              <Car className="h-12 w-12 text-muted-foreground/20" />
            </div>
          )}
          
          {isHighRated && (
            <div className="absolute -top-1 -right-1 sm:top-2 sm:right-2">
              <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-400/90 text-[10px] font-bold text-white shadow-lg">
                <Star className="h-2.5 w-2.5 fill-white" />
                {rating}
              </div>
            </div>
          )}
        </div>

        {/* Infos */}
        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-semibold truncate group-hover:text-primary transition-colors">
                  {vehicle.full_name}
                </h3>
                {vehicle.is_featured && (
                  <Sparkles className="h-3.5 w-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                <span className="flex items-center gap-0.5">
                  <MapPin className="h-3 w-3" />
                  {vehicle.location || t('vehicleCard.na') || 'N/A'}
                </span>
                <span className="text-muted-foreground/20">•</span>
                <span className="flex items-center gap-0.5">
                  <Gauge className="h-3 w-3" />
                  {vehicle.mileage?.toLocaleString() || 0} km
                </span>
                <span className="text-muted-foreground/20">•</span>
                <span className="flex items-center gap-0.5">
                  <Fuel className="h-3 w-3" />
                  {vehicle.fuel_type || 'Essence'}
                </span>
                <span className="text-muted-foreground/20">•</span>
                <span className="flex items-center gap-0.5">
                  <CalendarDays className="h-3 w-3" />
                  {vehicle.total_rentals || 0} {t('vehicleCard.locations') || 'locations'}
                </span>
              </div>
            </div>
            <Badge variant={status.variant as 'default' | 'secondary' | 'destructive' | 'outline'} className="flex-shrink-0 gap-1 text-xs self-start sm:self-auto">
              {status.icon}
              {status.label}
            </Badge>
          </div>

          {/* Prix et actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary">
                {formatPrice(vehicle.rental_price_per_day)} FCFA
              </span>
              <span className="text-xs text-muted-foreground">/{t("vehicleCard.day")}</span>
              {showStats && (
                <>
                  <span className="text-muted-foreground/20 hidden sm:inline">|</span>
                  <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {rating}
                  </span>
                </>
              )}
            </div>

            {showActions && can('manage_vehicles') && (
              <div className="flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full hover:bg-primary-50 hover:text-primary touch-manipulation"
                  onClick={handleView}
                  aria-label={t('vehicleCard.view') || 'Voir'}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <PermissionGuard permission="manage_vehicles">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-full hover:bg-blue-50 hover:text-blue-600 touch-manipulation"
                    onClick={handleEdit}
                    aria-label={t('vehicleCard.edit') || 'Modifier'}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </PermissionGuard>
                <PermissionGuard permission="manage_vehicles">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-full hover:bg-red-50 hover:text-red-600 touch-manipulation"
                    onClick={handleDelete}
                    aria-label={t('vehicleCard.delete') || 'Supprimer'}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </PermissionGuard>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full hover:bg-rose-50 hover:text-rose-500 touch-manipulation"
                  onClick={handleLike}
                  aria-label={t('vehicleCard.favorite') || 'Favori'}
                >
                  <Heart className={cn(
                    "h-4 w-4 transition-colors",
                    isLiked ? "fill-rose-500 text-rose-500" : "text-muted-foreground"
                  )} />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Flèche mobile */}
        <ChevronRight className="h-5 w-5 text-muted-foreground/30 flex-shrink-0 sm:hidden" />
      </div>
    );
  }

  // ============================================
  // MODE GRILLE (DESKTOP)
  // ============================================
  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-500",
        "hover:shadow-2xl hover:-translate-y-2",
        "active:scale-[0.97] active:shadow-lg",
        "border border-border/50 hover:border-primary-300/50 dark:hover:border-primary-700/50",
        "cursor-pointer touch-manipulation",
        "bg-gradient-to-br from-background to-background/80",
        animate && "animate-fadeIn",
        className
      )}
      style={{ animationDelay: `${index * 100}ms` }}
      onClick={handleCardClick}
    >
      {/* Effet de brillance */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/0 via-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:via-primary-500/5 group-hover:to-primary-500/10 transition-all duration-700 pointer-events-none" />

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted to-muted/50">
        {vehicle.main_image ? (
          <>
            {!isImageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted animate-pulse" />
            )}
            <img
              src={vehicle.main_image}
              alt={vehicle.full_name}
              className={cn(
                "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                isImageLoaded ? 'opacity-100' : 'opacity-0'
              )}
              onLoad={() => setIsImageLoaded(true)}
              loading="lazy"
            />
          </>
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <Car className="h-20 w-20 text-muted-foreground/20 transition-transform duration-500 group-hover:scale-110" />
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badge statut - CORRIGÉ */}
        <Badge
          variant={status.variant as 'default' | 'secondary' | 'destructive' | 'outline'}
          className={cn(
            "absolute top-2 left-2 sm:top-3 sm:left-3 text-[10px] sm:text-xs shadow-lg gap-0.5 sm:gap-1",
            "backdrop-blur-sm bg-background/80"
          )}
        >
          {status.icon}
          {status.label}
        </Badge>

        {/* Badge note */}
        {isHighRated && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
            <div className="flex items-center gap-0.5 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full bg-amber-400/95 text-[9px] sm:text-[11px] font-bold text-white shadow-lg backdrop-blur-sm">
              <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-white" />
              {rating}
            </div>
          </div>
        )}

        {/* Bouton like */}
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "absolute bottom-2 right-2 sm:bottom-3 sm:right-3 h-8 w-8 sm:h-9 sm:w-9 p-0 rounded-full",
            "bg-background/80 backdrop-blur-sm hover:bg-background",
            "transition-all duration-300 touch-manipulation",
            isLiked ? "scale-110" : "scale-100"
          )}
          onClick={handleLike}
          aria-label={t('vehicleCard.favorite') || 'Favori'}
        >
          <Heart className={cn(
            "h-3.5 w-3.5 sm:h-4 sm:w-4 transition-all duration-300",
            isLiked ? "fill-rose-500 text-rose-500 scale-110" : "text-muted-foreground group-hover:scale-110"
          )} />
        </Button>

        {/* Overlay actions - visible uniquement si permission */}
        {can('manage_vehicles') && (
          <div className={cn(
            "absolute inset-0 flex items-center justify-center gap-1.5 sm:gap-2",
            "bg-black/40 backdrop-blur-sm",
            "transition-all duration-500",
            isHovered && !isMobile ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          >
            <Button
              variant="secondary"
              size="sm"
              className="gap-1 shadow-lg hover:scale-105 transition-transform touch-manipulation text-xs sm:text-sm"
              onClick={handleView}
            >
              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{t('vehicleCard.view') || 'Voir'}</span>
            </Button>
            <PermissionGuard permission="manage_vehicles">
              <Button
                variant="secondary"
                size="sm"
                className="gap-1 shadow-lg hover:scale-105 transition-transform touch-manipulation text-xs sm:text-sm"
                onClick={handleEdit}
              >
                <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">{t('vehicleCard.edit') || 'Modifier'}</span>
              </Button>
            </PermissionGuard>
            <PermissionGuard permission="manage_vehicles">
              <Button
                variant="destructive"
                size="sm"
                className="gap-1 shadow-lg hover:scale-105 transition-transform touch-manipulation text-xs sm:text-sm"
                onClick={handleDelete}
              >
                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">{t('vehicleCard.delete') || 'Supprimer'}</span>
              </Button>
            </PermissionGuard>
          </div>
        )}

        {/* Badge "À la une" */}
        {vehicle.is_featured && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 sm:top-3">
            <div className="flex items-center gap-0.5 px-2 py-0.5 sm:px-3 sm:py-0.5 rounded-full bg-amber-400/90 text-[8px] sm:text-[10px] font-bold text-white shadow-lg backdrop-blur-sm">
              <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span className="hidden xs:inline">{t('vehicleCard.featured') || 'À la une'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Contenu */}
      <CardContent className="p-3 sm:p-4 space-y-1.5 sm:space-y-2.5">
        <div>
          <div className="flex items-start justify-between gap-1">
            <h3 className="font-semibold text-sm sm:text-base truncate group-hover:text-primary transition-colors">
              {vehicle.full_name}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-muted-foreground mt-0.5">
            <span className="flex items-center gap-0.5">
              <MapPin className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span className="truncate max-w-[80px] sm:max-w-none">{vehicle.location || t('vehicleCard.na') || 'N/A'}</span>
            </span>
            <span className="text-muted-foreground/20">•</span>
            <span className="flex items-center gap-0.5">
              <Fuel className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              {vehicle.fuel_type || 'Essence'}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-border/50">
          <div className="flex items-baseline gap-0.5">
            <span className="text-sm sm:text-lg font-bold text-primary">
              {formatPrice(vehicle.rental_price_per_day)}
            </span>
            <span className="text-[9px] sm:text-xs text-muted-foreground ml-0.5">{t('vehicleCard.per_day') || 'FCFA/jour'}</span>
          </div>
          {showStats && (
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-muted-foreground">
              <span className="flex items-center gap-0.5">
                <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-amber-400 text-amber-400" />
                {rating}
              </span>
              <span className="text-muted-foreground/20">•</span>
              <span className="flex items-center gap-0.5">
                <CalendarDays className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                {vehicle.total_rentals || 0}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default VehicleCard;