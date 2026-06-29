import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useVehicle, useDeleteVehicle } from '@/hooks/useVehicles';
import { format, formatDistanceToNow } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Car,
  MapPin,
  Gauge,
  Fuel,
  CalendarDays,
  Star,
  DollarSign,
  Users,
  DoorOpen,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  Calendar,
  Tag,
  Settings,
  Info,
  FileText,
  Shield,
  Wrench,
  Share2,
  Heart,
  Printer,
  ChevronDown,
  ChevronUp,
  Check,
  Loader2,
  Sparkles,
  Award,
  TrendingUp,
  BarChart3,
  MessageCircle,
  Link2,
  QrCode,
  Maximize2,
  Minimize2,
  FolderTree,
  Gift,
  Timer,
  Gem,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { t } from 'i18next';
import { PermissionGuard } from '@/components/auth/PermissionGuard';

// ============================================
// CONFIGURATION DES STATUTS
// ============================================
const statusConfig: Record<
  string,
  {
    label: string;
    color: string;
    icon: React.ReactNode;
    gradient: string;
    glow: string;
  }
> = {
  available: {
    label: 'Disponible',
    color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800',
    icon: <CheckCircle className="h-4 w-4" />,
    gradient: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/30',
  },
  rented: {
    label: 'Loué',
    color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
    icon: <Clock className="h-4 w-4" />,
    gradient: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/30',
  },
  reserved: {
    label: 'Réservé',
    color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800',
    icon: <Calendar className="h-4 w-4" />,
    gradient: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/30',
  },
  maintenance: {
    label: 'Maintenance',
    color: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800',
    icon: <Wrench className="h-4 w-4" />,
    gradient: 'from-orange-500 to-red-500',
    glow: 'shadow-orange-500/30',
  },
  sold: {
    label: 'Vendu',
    color: 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700',
    icon: <DollarSign className="h-4 w-4" />,
    gradient: 'from-gray-500 to-gray-600',
    glow: 'shadow-gray-500/30',
  },
  unavailable: {
    label: 'Indisponible',
    color: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800',
    icon: <XCircle className="h-4 w-4" />,
    gradient: 'from-red-500 to-rose-500',
    glow: 'shadow-red-500/30',
  },
};

// ============================================
// COMPOSANT DETAIL CARD ANIMÉ
// ============================================
const AnimatedDetailCard: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  color?: 'blue' | 'purple' | 'emerald' | 'rose' | 'orange' | 'indigo' | 'amber' | 'teal' | 'pink';
  className?: string;
  delay?: number;
}> = ({ title, icon, children, color = 'blue', className, delay = 0 }) => {
  const colorMap: Record<
    string,
    {
      gradient: string;
      text: string;
      bg: string;
      border: string;
      glow: string;
      dot: string;
      shimmer: string;
    }
  > = {
    blue: {
      gradient: 'from-blue-500 via-blue-400 to-cyan-400',
      text: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-blue-950/20 dark:to-cyan-950/10',
      border: 'border-blue-200/50 dark:border-blue-800/30',
      glow: 'shadow-blue-500/20',
      dot: 'bg-blue-500',
      shimmer: 'from-blue-500/20 via-blue-400/10 to-transparent',
    },
    purple: {
      gradient: 'from-purple-500 via-violet-500 to-purple-400',
      text: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-gradient-to-br from-purple-50/50 to-violet-50/30 dark:from-purple-950/20 dark:to-violet-950/10',
      border: 'border-purple-200/50 dark:border-purple-800/30',
      glow: 'shadow-purple-500/20',
      dot: 'bg-purple-500',
      shimmer: 'from-purple-500/20 via-violet-500/10 to-transparent',
    },
    emerald: {
      gradient: 'from-emerald-500 via-emerald-400 to-teal-400',
      text: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-gradient-to-br from-emerald-50/50 to-teal-50/30 dark:from-emerald-950/20 dark:to-teal-950/10',
      border: 'border-emerald-200/50 dark:border-emerald-800/30',
      glow: 'shadow-emerald-500/20',
      dot: 'bg-emerald-500',
      shimmer: 'from-emerald-500/20 via-emerald-400/10 to-transparent',
    },
    rose: {
      gradient: 'from-rose-500 via-rose-400 to-pink-400',
      text: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-gradient-to-br from-rose-50/50 to-pink-50/30 dark:from-rose-950/20 dark:to-pink-950/10',
      border: 'border-rose-200/50 dark:border-rose-800/30',
      glow: 'shadow-rose-500/20',
      dot: 'bg-rose-500',
      shimmer: 'from-rose-500/20 via-rose-400/10 to-transparent',
    },
    orange: {
      gradient: 'from-orange-500 via-amber-500 to-orange-400',
      text: 'text-orange-600 dark:text-orange-400',
      bg: 'bg-gradient-to-br from-orange-50/50 to-amber-50/30 dark:from-orange-950/20 dark:to-amber-950/10',
      border: 'border-orange-200/50 dark:border-orange-800/30',
      glow: 'shadow-orange-500/20',
      dot: 'bg-orange-500',
      shimmer: 'from-orange-500/20 via-amber-500/10 to-transparent',
    },
    indigo: {
      gradient: 'from-indigo-500 via-indigo-400 to-purple-400',
      text: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-gradient-to-br from-indigo-50/50 to-purple-50/30 dark:from-indigo-950/20 dark:to-purple-950/10',
      border: 'border-indigo-200/50 dark:border-indigo-800/30',
      glow: 'shadow-indigo-500/20',
      dot: 'bg-indigo-500',
      shimmer: 'from-indigo-500/20 via-indigo-400/10 to-transparent',
    },
    amber: {
      gradient: 'from-amber-500 via-yellow-500 to-amber-400',
      text: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-gradient-to-br from-amber-50/50 to-yellow-50/30 dark:from-amber-950/20 dark:to-yellow-950/10',
      border: 'border-amber-200/50 dark:border-amber-800/30',
      glow: 'shadow-amber-500/20',
      dot: 'bg-amber-500',
      shimmer: 'from-amber-500/20 via-yellow-500/10 to-transparent',
    },
    teal: {
      gradient: 'from-teal-500 via-teal-400 to-cyan-400',
      text: 'text-teal-600 dark:text-teal-400',
      bg: 'bg-gradient-to-br from-teal-50/50 to-cyan-50/30 dark:from-teal-950/20 dark:to-cyan-950/10',
      border: 'border-teal-200/50 dark:border-teal-800/30',
      glow: 'shadow-teal-500/20',
      dot: 'bg-teal-500',
      shimmer: 'from-teal-500/20 via-teal-400/10 to-transparent',
    },
    pink: {
      gradient: 'from-pink-500 via-pink-400 to-rose-400',
      text: 'text-pink-600 dark:text-pink-400',
      bg: 'bg-gradient-to-br from-pink-50/50 to-rose-50/30 dark:from-pink-950/20 dark:to-rose-950/10',
      border: 'border-pink-200/50 dark:border-pink-800/30',
      glow: 'shadow-pink-500/20',
      dot: 'bg-pink-500',
      shimmer: 'from-pink-500/20 via-pink-400/10 to-transparent',
    },
  };

  const c = colorMap[color] || colorMap.blue;

  return (
    <Card
      className={cn(
        'relative overflow-hidden border shadow-xl transition-all duration-500 p-5',
        'hover:shadow-2xl hover:-translate-y-1',
        c.bg,
        c.border,
        c.glow,
        'group',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Fond animé - particules flottantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none ">
        <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-gradient-to-br from-current/5 to-transparent blur-2xl animate-float" />
        <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-gradient-to-tr from-current/5 to-transparent blur-2xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-current/3 blur-3xl animate-pulse-slow" />
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
      </div>

      {/* Ligne de couleur animée */}
      <div className={cn(
        'absolute top-0 left-0 right-0 h-1 bg-gradient-to-r p-1',
        c.gradient,
        'animate-shimmer-line'
      )} />

      {/* Points lumineux */}
      <div className="absolute top-4 right-4 flex gap-1.5 ">
        <div className={cn('w-1.5 h-1.5 rounded-full', c.dot, 'animate-pulse-dot')} />
        <div className={cn('w-1.5 h-1.5 rounded-full', c.dot, 'animate-pulse-dot-delayed')} />
        <div className={cn('w-1.5 h-1.5 rounded-full', c.dot, 'animate-pulse-dot-more-delayed')} />
      </div>

      <CardHeader className="relative">
        <div className="flex items-center gap-3 ">
          <div className={cn(
            'p-2.5 rounded-xl bg-gradient-to-br from-current/10 to-current/5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3',
            c.text
          )}>
            {icon}
          </div>
          <div>
            <CardTitle className={cn('text-lg font-bold ', c.text)}>
              {title}
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground/70">
              {t('vehicleDetail.full_details')}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative">
        {children}
      </CardContent>

      {/* Coin décoratif */}
      <div className="absolute bottom-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
        <div className={cn(
          'absolute bottom-0 right-0 w-24 h-24 rotate-45 translate-y-1/2 translate-x-1/2 ',
          'bg-gradient-to-br from-current/5 to-transparent'
        )} />
      </div>
    </Card>
  );
};

// ============================================
// COMPOSANT FILTRE HORIZONTAL
// ============================================
const HorizontalFilters: React.FC<{
  categories: { id: string; label: string; icon: React.ReactNode; color: string }[];
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}> = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="relative ">
      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-thin px-1">
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onCategoryChange(cat.id)}
            className={cn(
              'flex-shrink-0 gap-2 rounded-full px-4 transition-all duration-300',
              activeCategory === cat.id
                ? 'shadow-lg shadow-primary-500/20'
                : 'hover:bg-muted/50'
            )}
          >
            <span className={cn(
              'transition-colors',
              activeCategory === cat.id ? 'text-primary-foreground' : 'text-muted-foreground'
            )}>
              {cat.icon}
            </span>
            <span className="whitespace-nowrap">{cat.label}</span>
            {activeCategory === cat.id && (
              <span className="ml-1 w-1.5 h-1.5 rounded-full bg-primary-foreground/50 animate-pulse" />
            )}
          </Button>
        ))}
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none" />
    </div>
  );
};

// ============================================
// COMPOSANT SKELETON
// ============================================
const VehicleDetailsSkeleton: React.FC = () => (
  <div className="space-y-6 animate-pulse">
    <div className="flex items-center gap-4">
      <Skeleton className="h-10 w-10 rounded-full" />
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-8 w-24 rounded-full" />
    </div>
    <Skeleton className="h-[400px] w-full rounded-2xl" />
    <div className="grid gap-4 md:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-28 rounded-xl" />
      ))}
    </div>
    <Skeleton className="h-12 w-full rounded-xl" />
    <div className="grid gap-6 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-64 rounded-xl" />
      ))}
    </div>
  </div>
);

// ============================================
// COMPOSANT STAT CARD ANIMÉ
// ============================================
const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  color?: string;
  loading?: boolean;
}> = ({ icon, label, value, subValue, color = 'blue', loading }) => {
  const colorMap: Record<
    string,
    { bg: string; text: string; glow: string; border: string; hover: string }
  > = {
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/30',
      text: 'text-blue-600 dark:text-blue-400',
      glow: 'shadow-blue-500/20',
      border: 'border-blue-200 dark:border-blue-800',
      hover: 'hover:shadow-blue-500/30',
    },
    green: {
      bg: 'bg-green-50 dark:bg-green-950/30',
      text: 'text-green-600 dark:text-green-400',
      glow: 'shadow-green-500/20',
      border: 'border-green-200 dark:border-green-800',
      hover: 'hover:shadow-green-500/30',
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/30',
      text: 'text-purple-600 dark:text-purple-400',
      glow: 'shadow-purple-500/20',
      border: 'border-purple-200 dark:border-purple-800',
      hover: 'hover:shadow-purple-500/30',
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/30',
      text: 'text-amber-600 dark:text-amber-400',
      glow: 'shadow-amber-500/20',
      border: 'border-amber-200 dark:border-amber-800',
      hover: 'hover:shadow-amber-500/30',
    },
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
      text: 'text-emerald-600 dark:text-emerald-400',
      glow: 'shadow-emerald-500/20',
      border: 'border-emerald-200 dark:border-emerald-800',
      hover: 'hover:shadow-emerald-500/30',
    },
    rose: {
      bg: 'bg-rose-50 dark:bg-rose-950/30',
      text: 'text-rose-600 dark:text-rose-400',
      glow: 'shadow-rose-500/20',
      border: 'border-rose-200 dark:border-rose-800',
      hover: 'hover:shadow-rose-500/30',
    },
    indigo: {
      bg: 'bg-indigo-50 dark:bg-indigo-950/30',
      text: 'text-indigo-600 dark:text-indigo-400',
      glow: 'shadow-indigo-500/20',
      border: 'border-indigo-200 dark:border-indigo-800',
      hover: 'hover:shadow-indigo-500/30',
    },
    teal: {
      bg: 'bg-teal-50 dark:bg-teal-950/30',
      text: 'text-teal-600 dark:text-teal-400',
      glow: 'shadow-teal-500/20',
      border: 'border-teal-200 dark:border-teal-800',
      hover: 'hover:shadow-teal-500/30',
    },
    pink: {
      bg: 'bg-pink-50 dark:bg-pink-950/30',
      text: 'text-pink-600 dark:text-pink-400',
      glow: 'shadow-pink-500/20',
      border: 'border-pink-200 dark:border-pink-800',
      hover: 'hover:shadow-pink-500/30',
    },
  };

  const c = colorMap[color] || colorMap.blue;

  if (loading) {
    return (
      <Card className="relative overflow-hidden border-0 shadow-lg">
        <CardContent className="pt-6">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-4 w-24 mt-2" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        'relative overflow-hidden border shadow-lg transition-all duration-500 p-4 pt-2 ',
        'hover:shadow-xl hover:-translate-y-1.5',
        c.border,
        c.hover,
        'group cursor-pointer'
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-current/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-current/5 blur-2xl group-hover:scale-150 transition-transform duration-700" />
      <CardContent className="relative pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-2xl font-bold tracking-tight animate-count">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
            {subValue && (
              <p className="text-xs text-muted-foreground/60 animate-fadeIn">{subValue}</p>
            )}
          </div>
          <div
            className={cn(
              'p-2.5 rounded-xl transition-all duration-500',
              'group-hover:scale-110 group-hover:rotate-3',
              'group-hover:shadow-lg',
              c.bg,
              c.text
            )}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// ============================================
// COMPOSANT GALERIE D'IMAGES
// ============================================
const ImageGallery: React.FC<{
  images: string[];
  mainImage?: string | null;
  vehicleName: string;
}> = ({ images, mainImage, vehicleName }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const allImages = useMemo(() => {
    const imgs = mainImage ? [mainImage] : [];
    return [...imgs, ...images];
  }, [images, mainImage]);

  if (allImages.length === 0) {
    return (
      <Card className="relative h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-muted/50 to-muted/30 flex items-center justify-center border-dashed border-2 border-muted">
        <div className="text-center animate-float">
          <Car className="h-20 w-20 text-muted-foreground/20 mx-auto mb-4" />
          <p className="text-muted-foreground">Aucune image disponible</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-0 shadow-xl rounded-2xl group">
      <div
        className={cn(
          'relative h-[400px] overflow-hidden cursor-pointer',
          isFullscreen &&
            'fixed inset-0 z-50 h-screen rounded-none bg-black/95 backdrop-blur-xl'
        )}
        onClick={() => setIsFullscreen(!isFullscreen)}
      >
        <img
          src={allImages[selectedImage]}
          alt={vehicleName}
          className={cn(
            'w-full h-full object-cover transition-transform duration-700',
            isZoomed && 'scale-150 cursor-zoom-out',
            !isZoomed && 'cursor-zoom-in'
          )}
          onClick={(e) => {
            e.stopPropagation();
            setIsZoomed(!isZoomed);
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 pointer-events-none" />

        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-black/60 text-white border-0 backdrop-blur-sm gap-1.5 animate-fadeIn">
            <Tag className="h-3 w-3" />
            {selectedImage + 1} / {allImages.length}
          </Badge>
        </div>

        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="h-9 w-9 bg-black/60 text-white border-0 backdrop-blur-sm hover:bg-black/80 transition-all duration-300 hover:scale-110"
            onClick={(e) => {
              e.stopPropagation();
              setIsFullscreen(!isFullscreen);
            }}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-9 w-9 bg-black/60 text-white border-0 backdrop-blur-sm hover:bg-black/80 transition-all duration-300 hover:scale-110"
            onClick={(e) => {
              e.stopPropagation();
              toast.success('Image partagée');
            }}
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>

        {allImages.length > 1 && !isFullscreen && (
          <>
            <Button
              variant="secondary"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/60 text-white border-0 backdrop-blur-sm hover:bg-black/80 transition-all duration-300 hover:scale-110"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(
                  (prev) => (prev - 1 + allImages.length) % allImages.length
                );
              }}
            >
              <ChevronDown className="h-6 w-6 rotate-90" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/60 text-white border-0 backdrop-blur-sm hover:bg-black/80 transition-all duration-300 hover:scale-110"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage((prev) => (prev + 1) % allImages.length);
              }}
            >
              <ChevronDown className="h-6 w-6 -rotate-90" />
            </Button>
          </>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {allImages.map((_, index) => (
            <div
              key={index}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                selectedImage === index ? 'w-6 bg-white' : 'w-3 bg-white/50'
              )}
            />
          ))}
        </div>
      </div>

      {allImages.length > 1 && !isFullscreen && (
        <div className="flex gap-2 p-3 overflow-x-auto pb-2">
          {allImages.map((img, index) => (
            <button
              key={index}
              className={cn(
                'flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all duration-300',
                'border-2 hover:border-primary-500/50 hover:scale-105',
                selectedImage === index
                  ? 'border-primary-500 ring-2 ring-primary-500/20'
                  : 'border-transparent'
              )}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={img}
                alt={`${vehicleName} - ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </Card>
  );
};

// ============================================
// COMPOSANT DETAIL ROW ANIMÉ
// ============================================
const DetailRow: React.FC<{
  label: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ label, value, icon, className, delay = 0 }) => (
  <div
    className={cn(
      'flex items-center justify-between py-3 px-4 rounded-lg transition-all duration-300',
      'hover:bg-muted/30 hover:scale-[1.01]',
      'group animate-slideIn',
      className
    )}
    style={{ animationDelay: `${delay}ms` }}
  >
    <span className="text-sm text-muted-foreground flex items-center gap-2.5 ">
      <span className="text-muted-foreground/40 group-hover:text-primary transition-colors duration-300">
        {icon}
      </span>
      {label}
    </span>
    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
      {value}
    </span>
  </div>
);

// ============================================
// COMPOSANT FEATURES
// ============================================
const FeaturesList: React.FC<{ features: string[] }> = ({ features }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedFeatures = showAll ? features : features.slice(0, 8);

  if (features.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground animate-fadeIn">
        <p className="text-sm">Aucun équipement renseigné</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 pt-5">
        {displayedFeatures.map((feature, index) => (
          <Badge
            key={index}
            variant="secondary"
            className={cn(
              'text-sm py-1.5 px-3.5 p-5 rounded-[50px] ml-1 mr-1',
              'bg-gradient-to-r from-primary-50 to-primary-100/50',
              'dark:from-primary-950/30 dark:to-primary-900/20',
              'border-primary-200/50 dark:border-primary-800/30',
              'hover:scale-105 transition-all duration-200 shadow-sm',
              'animate-fadeIn'
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <Sparkles className="h-3 w-3 mr-1.5 text-primary-400" />
            {feature}
          </Badge>
        ))}
      </div>
      {features.length > 8 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAll(!showAll)}
          className="gap-1.5 text-xs hover:scale-105 transition-all duration-300"
        >
          {showAll ? (
            <>
              Voir moins <ChevronUp className="h-3 w-3" />
            </>
          ) : (
            <>
              Voir plus ({features.length - 8}) <ChevronDown className="h-3 w-3" />
            </>
          )}
        </Button>
      )}
    </div>
  );
};

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export const VehicleDetails: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === 'en' ? enUS : fr;
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const vehicleId = id ? parseInt(id, 10) : undefined;
  const { data: vehicle, isLoading, error, refetch } = useVehicle(vehicleId);
  const deleteVehicle = useDeleteVehicle();

  const [activeCategory, setActiveCategory] = useState('overview');
  const [isLiked, setIsLiked] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // ============================================
  // CATÉGORIES AVEC COULEURS
  // ============================================
  const categories = [
    { 
        id: 'overview', 
        label: t('vehicleDetail.categories.overview') || 'Aperçu', 
        icon: <Info className="h-4 w-4" />, 
        color: 'blue' 
    },
    { 
        id: 'general', 
        label: t('vehicleDetail.categories.general') || 'Général', 
        icon: <Car className="h-4 w-4" />, 
        color: 'purple' 
    },
    { 
        id: 'technical', 
        label: t('vehicleDetail.categories.technical') || 'Technique', 
        icon: <Settings className="h-4 w-4" />, 
        color: 'indigo' 
    },
    { 
        id: 'pricing', 
        label: t('vehicleDetail.categories.pricing') || 'Tarifs', 
        icon: <DollarSign className="h-4 w-4" />, 
        color: 'emerald' 
    },
    { 
        id: 'documents', 
        label: t('vehicleDetail.categories.documents') || 'Documents', 
        icon: <FileText className="h-4 w-4" />, 
        color: 'rose' 
    },
    { 
        id: 'maintenance', 
        label: t('vehicleDetail.categories.maintenance') || 'Maintenance', 
        icon: <Wrench className="h-4 w-4" />, 
        color: 'orange' 
    },
    { 
        id: 'statistics', 
        label: t('vehicleDetail.categories.statistics') || 'Statistiques', 
        icon: <BarChart3 className="h-4 w-4" />, 
        color: 'teal' 
    },
    { 
        id: 'availability', 
        label: t('vehicleDetail.categories.availability') || 'Disponibilité', 
        icon: <Shield className="h-4 w-4" />, 
        color: 'pink' 
    },
  ];

  // ============================================
  // FORMATTEURS
  // ============================================
  const formatRating = (rating: any): string => {
    if (rating === null || rating === undefined) return '0.0';
    const num = typeof rating === 'string' ? parseFloat(rating) : rating;
    if (isNaN(num)) return '0.0';
    return num.toFixed(1);
  };

  const formatPrice = (price: any): string => {
    if (price === null || price === undefined) return '0';
    const num = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(num)) return '0';
    return num.toLocaleString('fr-FR');
  };

  const formatDate = (date: string | null): string => {
    if (!date) return t('common.not_available') || 'Non défini';
    return format(new Date(date), 'PPP', { locale: dateLocale });
  };

  const formatTimeAgo = (date: string): string => {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: dateLocale });
  };

  // ============================================
  // GESTIONNAIRES
  // ============================================
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteVehicle.mutateAsync(vehicleId!);
      toast.success(t('common.success') || 'Véhicule supprimé avec succès');
      navigate('/vehicles');
    } catch (error) {
      toast.error(t('error.delete_failed') || 'Erreur lors de la suppression');
      setIsDeleting(false);
    }
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setIsCopied(true);
    toast.success('Lien copié dans le presse-papier');
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: vehicle?.full_name || 'Véhicule',
          text: `Découvrez ce véhicule: ${vehicle?.full_name}`,
          url: url,
        });
      } catch (error) {
        // User cancelled
      }
    } else {
      handleCopyLink();
    }
  };

  // ============================================
  // RENDU CONDITIONNEL
  // ============================================
  if (!vehicleId || isNaN(vehicleId)) {
    return (
      <Alert variant="destructive" className="max-w-2xl mx-auto mt-8">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          {t('error.invalid_id') || 'ID du véhicule invalide'}
        </AlertDescription>
      </Alert>
    );
  }

  if (isLoading) {
    return <VehicleDetailsSkeleton />;
  }

  if (error || !vehicle) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="space-y-3">
            <p>{t('error.load_failed') || 'Erreur lors du chargement du véhicule'}</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              {t('common.try_again') || 'Réessayer'}
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const status = statusConfig[vehicle.status] || statusConfig.unavailable;
  const ratingFormatted = formatRating(vehicle.rating);
  const vehicleName = vehicle.full_name || `${vehicle.brand_name} ${vehicle.model_name}`;
  const isHighRated = parseFloat(ratingFormatted) >= 4.5;
  const isNew = new Date(vehicle.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  // ============================================
  // STATS
  // ============================================
  const stats = [
    {
      icon: <DollarSign className="h-5 w-5" />,
      label: t('vehicles.details.price_per_day') || 'Prix / jour',
      value: `${formatPrice(vehicle.rental_price_per_day)} FCFA`,
      color: 'blue',
    },
    {
      icon: <Gauge className="h-5 w-5" />,
      label: t('vehicles.details.mileage') || 'Kilométrage',
      value: `${formatPrice(vehicle.mileage)} km`,
      color: 'green',
    },
    {
      icon: <Fuel className="h-5 w-5" />,
      label: t('vehicles.details.fuel_type') || 'Carburant',
      value: vehicle.fuel_type || t('common.unspecified') || 'Non spécifié',
      color: 'purple',
    },
    {
      icon: <Star className="h-5 w-5" />,
      label: t('vehicles.details.rating') || 'Note',
      value: `${ratingFormatted} ★`,
      subValue: isHighRated ? '⭐ Très bien noté' : '',
      color: 'amber',
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fadeIn px-3 sm:px-0 pb-8">
      {/* ============================================================
          EN-TÊTE
          ============================================================ */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="hover:bg-muted/50 transition-all duration-300 hover:scale-105"
          >
            <Link to="/vehicles">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('common.back') || 'Retour'}
            </Link>
          </Button>

          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              {vehicleName}
            </h1>
            {isNew && (
              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 animate-pulse shadow-lg shadow-emerald-500/20">
                <Sparkles className="h-3 w-3 mr-1" />
                Nouveau
              </Badge>
            )}
            {isHighRated && (
              <Badge className="bg-gradient-to-r from-amber-400 to-orange-400 text-white border-0 shadow-lg shadow-amber-500/20">
                <Award className="h-3 w-3 mr-1" />
                Top note
              </Badge>
            )}
          </div>

          <Badge
            className={cn(
              'gap-1.5 border shadow-sm transition-all duration-300 hover:scale-105',
              status.color
            )}
          >
            {status.icon}
            {status.label}
          </Badge>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="secondary"
            size="sm"
            onClick={()=>{navigate(`/requests/new/?vehicleId=${vehicleId}`)}}
            className="gap-1.5 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-950/30 transition-all duration-300"
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">{!t('commonfask_for') || 'faire une demande'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="gap-1.5 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-950/30 transition-all duration-300"
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">{t('common.share') || 'Partager'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyLink}
            className="gap-1.5 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-950/30 transition-all duration-300"
          >
            {isCopied ? (
              <Check className="h-4 w-4 text-emerald-500" />
            ) : (
              <Link2 className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">{isCopied ? t('common.copied') : t('common.copy_link')}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsLiked(!isLiked)}
            className="gap-1.5 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30 transition-all duration-300"
          >
            <Heart
              className={cn(
                'h-4 w-4 transition-all duration-300',
                isLiked && 'fill-rose-500 text-rose-500 scale-110'
              )}
            />
            <span className="hidden sm:inline">
              {isLiked ? t('common.favorite') : t('common.add_to_favorites')}
            </span>
          </Button>
          
          <PermissionGuard permission="manage_vehicles">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="gap-1.5 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-950/30 transition-all duration-300"
            >
              <Link to={`/vehicles/${vehicle.id}/edit`}>
                <Edit className="h-4 w-4" />
                <span className="hidden sm:inline">{t('common.edit') || 'Modifier'}</span>
              </Link>
            </Button>
          </PermissionGuard>

          <PermissionGuard permission="manage_vehicles">
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
              className="gap-1.5 transition-all duration-300"
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {isDeleting
                  ? t('common.loading') || 'Suppression...'
                  : t('common.delete') || 'Supprimer'}
              </span>
            </Button>
          </PermissionGuard>

        </div>
      </div>

      {/* ============================================================
          GALERIE D'IMAGES
          ============================================================ */}
      <ImageGallery
        images={vehicle.images || []}
        mainImage={vehicle.main_image}
        vehicleName={vehicleName}
      />

      {/* ============================================================
          STATS RAPIDES
          ============================================================ */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} loading={isLoading} />
        ))}
      </div>

      {/* ============================================================
          FILTRES HORIZONTAUX
          ============================================================ */}
      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            {t('common.categories') || 'Catégories'}
          </span>
          <span className="text-xs text-muted-foreground/50 animate-pulse">
            {categories.find(c => c.id === activeCategory)?.label}
          </span>
        </div>
        <HorizontalFilters
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {/* ============================================================
          CONTENU PAR CATÉGORIE - CADRES ANIMÉS
          ============================================================ */}
      <div className="animate-fadeIn">
        {/* APERÇU */}
        {activeCategory === 'overview' && (
          <div className="space-y-6">
            {vehicle.description && (
              <AnimatedDetailCard
                title={t('vehicles.details.description') || 'Description'}
                icon={<FileText className="h-5 w-5" />}
                color="blue"
                delay={0}
              >
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {vehicle.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/30 p-2 rounded-lg">
                    <Clock className="h-3 w-3" />
                    {t('common.updated_at') || 'Mis à jour'} :{' '}
                    {formatTimeAgo(vehicle.updated_at)}
                  </div>
                </div>
              </AnimatedDetailCard>
            )}

            {vehicle.features && vehicle.features.length > 0 && (
              <AnimatedDetailCard
                title={t('vehicles.details.features') || 'Équipements'}
                icon={<Sparkles className="h-5 w-5" />}
                color="amber"
                delay={100}
              >
                <FeaturesList features={vehicle.features} />
              </AnimatedDetailCard>
            )}

            <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
              {vehicle.rental_price_per_week && (
                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50/50 to-blue-100/30 dark:from-blue-950/20 dark:to-blue-900/10 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 group">
                  <CardContent className=" relative p-5">
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 animate-shimmer-line p-1" />
                    <p className="text-sm text-muted-foreground">
                      {t('vehicles.details.price_per_week') || 'Prix / semaine'}
                    </p>
                    <p className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                      {formatPrice(vehicle.rental_price_per_week)} FCFA
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-1 flex items-center gap-1">
                      <Gift className="h-3 w-3" />
                      {t('vehicleDetail.save_s')} 10%
                    </p>
                    <Progress value={90} className="mt-2 h-1" />
                  </CardContent>
                </Card>
              )}
              {vehicle.rental_price_per_month && (
                <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50/50 to-purple-100/30 dark:from-purple-950/20 dark:to-purple-900/10 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 group ">
                  <CardContent className="relative p-5">
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-500 animate-shimmer-line p-1" />
                    <p className="text-sm text-muted-foreground">
                      {t('vehicles.details.price_per_month') || 'Prix / mois'}
                    </p>
                    <p className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                      {formatPrice(vehicle.rental_price_per_month)} FCFA
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-1 flex items-center gap-1">
                      <Timer className="h-3 w-3" />
                      {t('vehicleDetail.save_s')} 20%
                    </p>
                    <Progress value={80} className="mt-2 h-1" />
                  </CardContent>
                </Card>
              )}
              {vehicle.sale_price && (
                <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50/50 to-amber-100/30 dark:from-amber-950/20 dark:to-amber-900/10 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 group">
                  <CardContent className="relative">
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 animate-shimmer-line" />
                    <p className="text-sm text-muted-foreground">
                      {t('vehicles.details.sale_price') || 'Prix de vente'}
                    </p>
                    <p className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                      {formatPrice(vehicle.sale_price)} FCFA
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-1 flex items-center gap-1">
                      <Gem className="h-3 w-3" />
                      Prix négociable
                    </p>
                    <Progress value={100} className="mt-2 h-1" />
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* GÉNÉRAL */}
        {activeCategory === 'general' && (
          <AnimatedDetailCard
            title={t('vehicles.details.general_info') || 'Informations générales'}
            icon={<Info className="h-5 w-5" />}
            color="purple"
          >
            <DetailRow
              label={t('vehicles.details.model') || 'Modèle'}
              value={vehicle.model_name}
              icon={<Car className="h-4 w-4" />}
              delay={0}
            />
            <DetailRow
              label={t('vehicles.details.brand') || 'Marque'}
              value={vehicle.brand_name}
              icon={<Tag className="h-4 w-4" />}
              delay={50}
            />
            <DetailRow
              label={t('vehicles.details.category') || 'Catégorie'}
              value={vehicle.category_name || t('common.unspecified') || 'Non catégorisé'}
              icon={<FolderTree className="h-4 w-4" />}
              delay={100}
            />
            <DetailRow
              label={t('vehicles.details.year') || 'Année'}
              value={vehicle.year || t('common.unspecified') || 'Non défini'}
              icon={<Calendar className="h-4 w-4" />}
              delay={150}
            />
            <DetailRow
              label={t('vehicles.details.license_plate') || "Plaque d'immatriculation"}
              value={vehicle.license_plate}
              icon={<Tag className="h-4 w-4" />}
              delay={200}
            />
            <DetailRow
              label={t('vehicles.details.color') || 'Couleur'}
              value={<span className="capitalize">{vehicle.color}</span>}
              icon={
                <div
                  className="h-4 w-4 rounded-full border shadow-sm transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: vehicle.color }}
                />
              }
              delay={250}
            />
            <DetailRow
              label={t('vehicles.details.location') || 'Localisation'}
              value={vehicle.location || t('common.not_available') || 'Non définie'}
              icon={<MapPin className="h-4 w-4" />}
              delay={300}
            />
          </AnimatedDetailCard>
        )}

        {/* TECHNIQUE */}
        {activeCategory === 'technical' && (
          <AnimatedDetailCard
            title={t('vehicles.details.technical_specs') || 'Caractéristiques techniques'}
            icon={<Settings className="h-5 w-5" />}
            color="indigo"
          >
            <DetailRow
              label={t('vehicles.details.transmission') || 'Transmission'}
              value={<span className="capitalize">{vehicle.transmission}</span>}
              icon={<Settings className="h-4 w-4" />}
              delay={0}
            />
            <DetailRow
              label={t('vehicles.details.seats') || 'Places'}
              value={vehicle.seats}
              icon={<Users className="h-4 w-4" />}
              delay={50}
            />
            <DetailRow
              label={t('vehicles.details.doors') || 'Portes'}
              value={vehicle.doors}
              icon={<DoorOpen className="h-4 w-4" />}
              delay={100}
            />
            <DetailRow
              label={t('vehicles.details.mileage') || 'Kilométrage'}
              value={`${formatPrice(vehicle.mileage)} km`}
              icon={<Gauge className="h-4 w-4" />}
              delay={150}
            />
            <DetailRow
              label={t('vehicles.details.fuel_type') || 'Carburant'}
              value={<span className="capitalize">{vehicle.fuel_type}</span>}
              icon={<Fuel className="h-4 w-4" />}
              delay={200}
            />
            <DetailRow
              label={t('vehicles.details.deposit') || 'Caution'}
              value={`${formatPrice(vehicle.deposit_amount)} FCFA`}
              icon={<Shield className="h-4 w-4" />}
              delay={250}
            />
          </AnimatedDetailCard>
        )}

        {/* TARIFS */}
        {activeCategory === 'pricing' && (
          <div className="grid gap-6 md:grid-cols-2">
            <AnimatedDetailCard
              title={t('vehicles.details.rental_prices') || 'Tarifs de location'}
              icon={<DollarSign className="h-5 w-5" />}
              color="emerald"
            >
              <DetailRow
                label={t('vehicles.details.price_per_day') || 'Prix / jour'}
                value={`${formatPrice(vehicle.rental_price_per_day)} FCFA`}
                icon={<DollarSign className="h-4 w-4" />}
              />
              {vehicle.rental_price_per_week && (
                <DetailRow
                  label={t('vehicles.details.price_per_week') || 'Prix / semaine'}
                  value={`${formatPrice(vehicle.rental_price_per_week)} FCFA (-10%)`}
                  icon={<DollarSign className="h-4 w-4" />}
                />
              )}
              {vehicle.rental_price_per_month && (
                <DetailRow
                  label={t('vehicles.details.price_per_month') || 'Prix / mois'}
                  value={`${formatPrice(vehicle.rental_price_per_month)} FCFA (-20%)`}
                  icon={<DollarSign className="h-4 w-4" />}
                />
              )}
            </AnimatedDetailCard>
            {vehicle.sale_price && (
              <AnimatedDetailCard
                title={t('vehicles.details.sale_price') || 'Prix de vente'}
                icon={<DollarSign className="h-5 w-5" />}
                color="amber"
              >
                <DetailRow
                  label={t('vehicles.details.sale_price') || 'Prix de vente'}
                  value={`${formatPrice(vehicle.sale_price)} FCFA`}
                  icon={<DollarSign className="h-4 w-4" />}
                />
              </AnimatedDetailCard>
            )}
          </div>
        )}

        {/* DOCUMENTS */}
        {activeCategory === 'documents' && (
          <PermissionGuard permission="manage_vehicles" fallback={null}>
            <AnimatedDetailCard
              title={t('vehicles.details.documents') || 'Documents'}
              icon={<FileText className="h-5 w-5" />}
              color="rose"
            >
              <DetailRow
                label={t('vehicles.details.registration_document') || 'Carte grise'}
                value={
                  vehicle.registration_document ? (
                    <a
                      href={vehicle.registration_document}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1 transition-all hover:scale-105"
                    >
                      <FileText className="h-3 w-3" />
                      Voir
                    </a>
                  ) : (
                    t('common.not_available') || 'Non disponible'
                  )
                }
                icon={<FileText className="h-4 w-4" />}
              />
              <DetailRow
                label={t('vehicles.details.insurance_document') || 'Assurance'}
                value={
                  vehicle.insurance_document ? (
                    <a
                      href={vehicle.insurance_document}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1 transition-all hover:scale-105"
                    >
                      <FileText className="h-3 w-3" />
                      Voir
                    </a>
                  ) : (
                    t('common.not_available') || 'Non disponible'
                  )
                }
                icon={<Shield className="h-4 w-4" />}
              />
            </AnimatedDetailCard>
          </PermissionGuard>
        )}

        {/* MAINTENANCE */}
        {activeCategory === 'maintenance' && (
          <PermissionGuard permission="manage_vehicles" fallback={null}>
            <AnimatedDetailCard
              title={t('vehicles.details.maintenance') || 'Maintenance'}
              icon={<Wrench className="h-5 w-5" />}
              color="orange"
            >
              <DetailRow
                label={t('vehicles.details.last_maintenance') || 'Dernière maintenance'}
                value={formatDate(vehicle.last_maintenance_date)}
                icon={<Calendar className="h-4 w-4" />}
              />
              <DetailRow
                label={t('vehicles.details.next_maintenance') || 'Prochaine maintenance'}
                value={formatDate(vehicle.next_maintenance_date)}
                icon={<Calendar className="h-4 w-4" />}
              />
            </AnimatedDetailCard>
          </PermissionGuard>
        )}

        {/* STATISTIQUES */}
        {activeCategory === 'statistics' && (
          <PermissionGuard permission="view_analytics">
            <AnimatedDetailCard
              title={t('vehicles.details.statistics') || 'Statistiques'}
              icon={<BarChart3 className="h-5 w-5" />}
              color="teal"
            >
              <DetailRow
                label={t('vehicles.details.total_rentals') || 'Total locations'}
                value={vehicle.total_rentals || 0}
                icon={<CalendarDays className="h-4 w-4" />}
              />
              <DetailRow
                label={t('vehicles.details.total_revenue') || 'Revenus générés'}
                value={`${formatPrice(vehicle.total_revenue)} FCFA`}
                icon={<TrendingUp className="h-4 w-4" />}
              />
              <DetailRow
                label={t('vehicles.details.average_rating') || 'Note moyenne'}
                value={`${ratingFormatted} ★`}
                icon={<Star className="h-4 w-4 fill-amber-400 text-amber-400" />}
              />
              <DetailRow
                label={t('vehicles.details.total_reviews') || "Nombre d'avis"}
                value={vehicle.reviews?.length || 0}
                icon={<MessageCircle className="h-4 w-4" />}
              />
            </AnimatedDetailCard>
          </PermissionGuard>
        )}

        {/* DISPONIBILITÉ */}
        {activeCategory === 'availability' && (
          <AnimatedDetailCard
            title={t('vehicles.details.availability') || 'Disponibilité'}
            icon={<Shield className="h-5 w-5" />}
            color="pink"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-2">
              <div className="flex flex-col items-start gap-1 p-3 bg-muted/20 rounded-xl transition-all duration-300 hover:scale-105 hover:bg-muted/40">
                <span className="text-xs text-muted-foreground">
                  {t('vehicles.details.available_for_rent') ||
                    'Disponible pour location'}
                </span>
                <Badge
                  variant={vehicle.is_available_for_rent ? 'default' : 'destructive'}
                  className="text-xs"
                >
                  {vehicle.is_available_for_rent ? '✅ Oui' : '❌ Non'}
                </Badge>
              </div>
              <div className="flex flex-col items-start gap-1 p-3 bg-muted/20 rounded-xl transition-all duration-300 hover:scale-105 hover:bg-muted/40">
                <span className="text-xs text-muted-foreground">
                  {t('vehicles.details.available_for_sale') ||
                    'Disponible pour vente'}
                </span>
                <Badge
                  variant={vehicle.is_available_for_sale ? 'default' : 'destructive'}
                  className="text-xs"
                >
                  {vehicle.is_available_for_sale ? '✅ Oui' : '❌ Non'}
                </Badge>
              </div>
              <div className="flex flex-col items-start gap-1 p-3 bg-muted/20 rounded-xl transition-all duration-300 hover:scale-105 hover:bg-muted/40">
                <span className="text-xs text-muted-foreground">
                  {t('vehicles.details.is_active') || 'Actif'}
                </span>
                <Badge
                  variant={vehicle.is_active ? 'default' : 'destructive'}
                  className="text-xs"
                >
                  {vehicle.is_active ? '✅ Oui' : '❌ Non'}
                </Badge>
              </div>
              <div className="flex flex-col items-start gap-1 p-3 bg-muted/20 rounded-xl transition-all duration-300 hover:scale-105 hover:bg-muted/40">
                <span className="text-xs text-muted-foreground">
                  {t('vehicles.details.is_featured') || 'À la une'}
                </span>
                <Badge
                  variant={vehicle.is_featured ? 'default' : 'secondary'}
                  className="text-xs"
                >
                  {vehicle.is_featured ? '⭐ Oui' : 'Non'}
                </Badge>
              </div>
            </div>
          </AnimatedDetailCard>
        )}
      </div>

      {/* ============================================================
          PIED DE PAGE
          ============================================================ */}
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="py-4">
          <div className="flex flex-wrap items-center justify-between gap-4 pl-5 pr-5">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span>
                  {t('common.created_at') || 'Créé le'} :{' '}
                  {formatDate(vehicle.created_at)}
                </span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>
                  {t('common.updated_at') || 'Mis à jour'} :{' '}
                  {formatTimeAgo(vehicle.updated_at)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.print()}
                className="gap-1.5 hover:scale-105 transition-all duration-300"
              >
                <Printer className="h-4 w-4" />
                {t('common.print') || 'Imprimer'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const url = `${window.location.origin}/vehicles/${vehicle.id}`;
                  navigator.clipboard.writeText(url);
                  toast.success('Lien copié !');
                }}
                className="gap-1.5 hover:scale-105 transition-all duration-300"
              >
                <QrCode className="h-4 w-4" />
                QR Code
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VehicleDetails;