import React from 'react';
import { useTranslation } from 'react-i18next';
import { useVehicleStats } from '@/hooks/useVehicles';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Car, 
  Activity, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  Sparkles,
  Shield,
  BarChart3,
  ArrowUp,
  ArrowDown,
  Minus,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface VehicleStatsProps {
  filters?: any;
  className?: string;
}

export const VehicleStats: React.FC<VehicleStatsProps> = ({ 
  filters, 
  className 
}) => {
  const { t } = useTranslation();
  const { data, isLoading, isFetching } = useVehicleStats(filters);
  const isLoadingData = isLoading || isFetching;

  // ============================================
  // STATISTIQUES PRINCIPALES
  // ============================================
  const mainStats = [
    {
      key: 'total',
      label: t('vehicles.stats.total') || 'Total',
      value: data?.total || 0,
      icon: Car,
      iconColor: 'text-blue-500',
      bgGradient: 'from-blue-500/10 to-blue-600/5',
      borderColor: 'border-blue-200/50 dark:border-blue-800/30',
      trend: '+12%',
      trendUp: true,
      description: t('vehicles.stats.total_desc') || 'Tous les véhicules',
    },
    {
      key: 'available',
      label: t('vehicles.stats.available') || 'Disponibles',
      value: data?.available || 0,
      icon: CheckCircle,
      iconColor: 'text-emerald-500',
      bgGradient: 'from-emerald-500/10 to-emerald-600/5',
      borderColor: 'border-emerald-200/50 dark:border-emerald-800/30',
      trend: '+5%',
      trendUp: true,
      description: t('vehicles.stats.available_desc') || 'Prêts à louer',
    },
    {
      key: 'rented',
      label: t('vehicles.stats.rented') || 'En location',
      value: data?.rented || 0,
      icon: Clock,
      iconColor: 'text-amber-500',
      bgGradient: 'from-amber-500/10 to-amber-600/5',
      borderColor: 'border-amber-200/50 dark:border-amber-800/30',
      trend: '-3%',
      trendUp: false,
      description: t('vehicles.stats.rented_desc') || 'Actuellement loués',
    },
    {
      key: 'maintenance',
      label: t('vehicles.stats.maintenance') || 'En maintenance',
      value: data?.maintenance || 0,
      icon: AlertCircle,
      iconColor: 'text-orange-500',
      bgGradient: 'from-orange-500/10 to-orange-600/5',
      borderColor: 'border-orange-200/50 dark:border-orange-800/30',
      trend: '0%',
      trendUp: null,
      description: t('vehicles.stats.maintenance_desc') || 'En réparation',
    },
  ];

  // ============================================
  // STATISTIQUES SECONDAIRES
  // ============================================
  const secondaryStats = [
    {
      key: 'reserved',
      label: t('vehicles.stats.reserved') || 'Réservés',
      value: data?.reserved || 0,
      icon: Shield,
      iconColor: 'text-violet-500',
      bgGradient: 'from-violet-500/10 to-violet-600/5',
      borderColor: 'border-violet-200/50 dark:border-violet-800/30',
    },
    {
      key: 'sold',
      label: t('vehicles.stats.sold') || 'Vendus',
      value: data?.sold || 0,
      icon: TrendingUp,
      iconColor: 'text-rose-500',
      bgGradient: 'from-rose-500/10 to-rose-600/5',
      borderColor: 'border-rose-200/50 dark:border-rose-800/30',
    },
    {
      key: 'unavailable',
      label: t('vehicles.stats.unavailable') || 'Indisponibles',
      value: data?.unavailable || 0,
      icon: Activity,
      iconColor: 'text-gray-500',
      bgGradient: 'from-gray-500/10 to-gray-600/5',
      borderColor: 'border-gray-200/50 dark:border-gray-800/30',
    },
  ];

  // ============================================
  // RENDU DU SKELETON
  // ============================================
  if (isLoadingData) {
    return (
      <div className={cn("grid gap-3 sm:gap-4 grid-cols-2 md:grid-cols-4", className)}>
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="relative overflow-hidden border-0 shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-muted/20 animate-pulse" />
            <CardContent className="pt-6 pb-4 relative">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-4 w-20" />
                </div>
                <Skeleton className="h-12 w-12 rounded-xl" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // ============================================
  // RENDU PRINCIPAL
  // ============================================
  return (
    <div className="space-y-4">
      {/* ============================================
          STATISTIQUES PRINCIPALES - SURDOUÉES
          ============================================ */}
      <div className={cn("grid gap-3 sm:gap-4 grid-cols-2 md:grid-cols-4", className)}>
        {mainStats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trendUp === true ? ArrowUp : stat.trendUp === false ? ArrowDown : Minus;
          const trendColor = stat.trendUp === true ? 'text-emerald-500' : stat.trendUp === false ? 'text-rose-500' : 'text-gray-400';

          return (
            <Card 
              key={stat.key}
              className={cn(
                "relative overflow-hidden transition-all duration-500 group",
                "hover:shadow-2xl hover:-translate-y-1",
                "border bg-gradient-to-br",
                stat.bgGradient,
                stat.borderColor,
                "cursor-default"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Effet de brillance */}
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-primary-400/5 blur-2xl group-hover:bg-primary-400/10 transition-all duration-700" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-violet-400/5 blur-2xl group-hover:bg-violet-400/10 transition-all duration-700" />
              
              {/* Ligne lumineuse */}
              <div className={cn(
                "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                stat.iconColor
              )} />

              <CardContent className="pt-5 pb-4 px-4 sm:px-5 relative">
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1 min-w-0">
                    {/* Valeur - TRÈS GROSSE */}
                    <p className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    
                    {/* Label */}
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    
                    {/* Description */}
                    <p className="text-[10px] sm:text-xs text-muted-foreground/60">
                      {stat.description}
                    </p>

                    {/* Trend */}
                    {stat.trend && (
                      <div className="flex items-center gap-1 mt-0.5">
                        <TrendIcon className={cn("h-3 w-3", trendColor)} />
                        <span className={cn("text-xs font-medium", trendColor)}>
                          {stat.trend}
                        </span>
                        <span className="text-[10px] text-muted-foreground/50">
                          {t('vehicles.stats.vs_last_month') || 'vs mois dernier'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Icône - SURDOUÉE */}
                  <div className={cn(
                    "relative flex-shrink-0 p-2.5 sm:p-3 rounded-xl transition-all duration-500",
                    "bg-gradient-to-br from-current/10 to-current/5",
                    "group-hover:scale-110 group-hover:rotate-3",
                    "shadow-lg shadow-current/5",
                    stat.iconColor
                  )}>
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    
                    {/* Animation de particule */}
                    <div className="absolute -top-1 -right-1">
                      <Sparkles className="h-2.5 w-2.5 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                </div>

                {/* Barre de progression */}
                {data?.total && data.total > 0 && (
                  <div className="mt-3 h-1 w-full rounded-full bg-muted/30 overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-1000 ease-out",
                        "bg-gradient-to-r from-current/50 to-current",
                        stat.iconColor
                      )}
                      style={{ 
                        width: `${(stat.value / (data?.total || 1)) * 100}%`,
                        animationDelay: `${index * 150}ms`
                      }}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ============================================
          STATISTIQUES SECONDAIRES
          ============================================ */}
      {secondaryStats.some(s => s.value > 0) && (
        <div className="grid gap-3 grid-cols-3">
          {secondaryStats.map((stat) => {
            const Icon = stat.icon;
            if (stat.value === 0) return null;
            
            return (
              <div 
                key={stat.key}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl transition-all duration-300",
                  "bg-gradient-to-br from-muted/30 to-muted/10",
                  "border border-muted/20",
                  "hover:bg-muted/40 hover:scale-[1.02]",
                  stat.borderColor
                )}
              >
                <div className={cn(
                  "p-2 rounded-lg",
                  stat.iconColor,
                  "bg-gradient-to-br from-current/10 to-current/5"
                )}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground truncate">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ============================================
          INDICATEUR DE PERFORMANCE
          ============================================ */}
      {data?.total && data.total > 0 && (
        <div className="flex items-center gap-4 px-4 py-2 rounded-lg bg-muted/20 border border-muted/30">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              {t('vehicles.stats.occupation') || "Taux d'occupation"}:
            </span>
          </div>
          <div className="flex-1 h-1.5 rounded-full bg-muted/30 overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-primary-500 to-violet-500 transition-all duration-1000"
              style={{ 
                width: `${((data?.rented || 0) / (data?.total || 1)) * 100}%`
              }}
            />
          </div>
          <span className="text-sm font-bold text-primary">
            {Math.round(((data?.rented || 0) / (data?.total || 1)) * 100)}%
          </span>
          <span className="text-[10px] text-muted-foreground">
            {t('vehicles.stats.occupation_desc') || 'Véhicules en location'}
          </span>
        </div>
      )}
    </div>
  );
};

export default VehicleStats;