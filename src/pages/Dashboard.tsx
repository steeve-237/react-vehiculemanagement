// src/pages/Dashboard.tsx
import React, { useState, useMemo, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { usePermissions } from '@/hooks/usePermissions';
import { useDashboardStats, usePopularVehicles } from '@/hooks/useDashboard';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { format, formatDistanceToNow, type Locale } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import {
  Car,
  Users,
  Calendar,
  ShoppingCart,
  TrendingUp,
  Activity,
  Wrench,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  AlertCircle,
  ChevronRight,
  Star,
  DollarSign,
  Percent,
  Sparkles,
  Zap,
  Award,
  Clock,
  Search,
  X,
  ChevronDown,
  MoreHorizontal,
  User,
  FileText,
  Edit,
  Trash2,
  LogIn,
  ShoppingBag,
  Heart,
  Shield,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Pagination } from '@/components/common/Pagination';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { PermissionGuard } from '@/components/auth/PermissionGuard';

// ============================================
// FORMATAGE DE L'HEURE SELON LA LANGUE
// ============================================
const formatTime = (date: Date, locale: Locale) => {
  const isEnglish = locale.code === 'en-US';
  if (isEnglish) {
    return format(date, 'hh:mm a', { locale });
  }
  return format(date, 'HH:mm', { locale });
};

// ============================================
// TYPES
// ============================================
type ActivityFilter = 'all' | 'create' | 'update' | 'delete' | 'login' | 'rental' | 'sale';
type VehicleSort = 'popular' | 'rating' | 'price' | 'recent';

// ============================================
// STAT CARD
// ============================================
const StatCard: React.FC<{
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: number;
  loading?: boolean;
  color?: string;
  permission?: string;
}> = ({ title, value, icon, change, loading, color = 'blue', permission }) => {
  const { t } = useTranslation();
  const { can } = usePermissions();
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  // ✅ Si une permission est requise et que l'utilisateur ne l'a pas, on cache
  if (permission && !can(permission as any)) {
    return null;
  }

  const colorMap: Record<string, { bg: string; text: string }> = {
    blue: { bg: 'bg-blue-50 dark:bg-blue-950/30', text: 'text-blue-600 dark:text-blue-400' },
    green: { bg: 'bg-green-50 dark:bg-green-950/30', text: 'text-green-600 dark:text-green-400' },
    purple: { bg: 'bg-purple-50 dark:bg-purple-950/30', text: 'text-purple-600 dark:text-purple-400' },
    orange: { bg: 'bg-orange-50 dark:bg-orange-950/30', text: 'text-orange-600 dark:text-orange-400' },
    emerald: { bg: 'bg-emerald-50 dark:bg-emerald-950/30', text: 'text-emerald-600 dark:text-emerald-400' },
    cyan: { bg: 'bg-cyan-50 dark:bg-cyan-950/30', text: 'text-cyan-600 dark:text-cyan-400' },
    red: { bg: 'bg-red-50 dark:bg-red-950/30', text: 'text-red-600 dark:text-red-400' },
    indigo: { bg: 'bg-indigo-50 dark:bg-indigo-950/30', text: 'text-indigo-600 dark:text-indigo-400' },
    rose: { bg: 'bg-rose-50 dark:bg-rose-950/30', text: 'text-rose-600 dark:text-rose-400' },
    teal: { bg: 'bg-teal-50 dark:bg-teal-950/30', text: 'text-teal-600 dark:text-teal-400' },
    amber: { bg: 'bg-amber-50 dark:bg-amber-950/30', text: 'text-amber-600 dark:text-amber-400' },
  };

  const c = colorMap[color] || colorMap.blue;

  return (
    <Card className={cn(
      "relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
      "bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50",
      "p-1"
    )}>
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10 bg-gradient-to-br from-primary-400 to-primary-600" />
      <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full opacity-5 bg-gradient-to-tr from-violet-400 to-purple-600" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full opacity-[0.03] bg-gradient-to-r from-blue-400 to-cyan-400" />
      
      <div className="absolute top-4 right-12 w-3 h-3 rounded-full opacity-20 bg-primary-400" />
      <div className="absolute bottom-8 left-12 w-2 h-2 rounded-full opacity-15 bg-violet-400" />
      <div className="absolute top-1/3 right-8 w-1.5 h-1.5 rounded-full opacity-10 bg-cyan-400" />

      <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2 pt-4 px-5">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn("p-2.5 rounded-xl transition-transform duration-300 hover:scale-110", c.bg)}>
          <div className={c.text}>{icon}</div>
        </div>
      </CardHeader>
      <CardContent className="relative px-5 pb-5">
        {loading ? (
          <Skeleton className="h-8 w-24" />
        ) : (
          <>
            <div className="text-2xl font-bold tracking-tight">{value}</div>
            {change !== undefined && (
              <div className="flex items-center mt-1.5">
                <div className={cn(
                  "flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                  isPositive ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400" :
                  isNegative ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400" :
                  "bg-gray-100 dark:bg-gray-800 text-muted-foreground"
                )}>
                  {isPositive ? <ArrowUpRight className="h-3 w-3" /> : isNegative ? <ArrowDownRight className="h-3 w-3" /> : null}
                  {isPositive ? '+' : ''}{change}%
                </div>
                <span className="text-xs text-muted-foreground ml-2">
                  {t('dashboard.stats.vs_previous') || 'vs période précédente'}
                </span>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

// ============================================
// ACTIVITY ITEM
// ============================================
const ActivityItem = React.memo(({ 
  activity, 
  index,
  isLast 
}: { 
  activity: any; 
  index: number;
  isLast?: boolean;
}) => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === 'en' ? enUS : fr;
  const [isExpanded, setIsExpanded] = useState(false);

  const config = useMemo(() => {
    const action = activity.action?.toLowerCase() || '';
    const map: Record<string, { icon: string; color: string; bg: string; label: string }> = {
      create: { icon: '➕', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30', label: t('dashboard.activity.filters.create') || 'Création' },
      update: { icon: '✏️', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950/30', label: t('dashboard.activity.filters.update') || 'Modification' },
      delete: { icon: '🗑️', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-950/30', label: t('dashboard.activity.filters.delete') || 'Suppression' },
      login: { icon: '🔐', color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-950/30', label: t('dashboard.activity.filters.login') || 'Connexion' },
      rental: { icon: '🚗', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/30', label: t('dashboard.activity.filters.rental') || 'Location' },
      sale: { icon: '💰', color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-950/30', label: t('dashboard.activity.filters.sale') || 'Vente' },
    };
    for (const [key, val] of Object.entries(map)) {
      if (action.includes(key)) return val;
    }
    return { icon: '📌', color: 'text-gray-600 dark:text-gray-400', bg: 'bg-gray-50 dark:bg-gray-800/50', label: t('common.actions') || 'Action' };
  }, [activity.action, t]);

  const userName = activity.user_details?.full_name || activity.user_details?.username || t('common.user') || 'Utilisateur';
  const userInitial = userName.charAt(0).toUpperCase();
  const activityTime = formatTime(new Date(activity.created_at), dateLocale);

  return (
    <>
      <div
        className={cn(
          "group flex items-start gap-3 p-3 rounded-xl transition-all duration-300",
          "hover:bg-muted/50 hover:scale-[1.01] cursor-pointer",
          "border-l-2 border-transparent hover:border-primary-500/50",
          "animate-slideIn relative overflow-hidden"
        )}
        style={{ animationDelay: `${index * 30}ms` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:via-primary-500/5 transition-all duration-500" />
        
        <div className="flex-shrink-0">
          <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center text-lg transition-transform duration-300 group-hover:scale-110", config.bg)}>
            {activity.user_details?.profile_picture ? (
              <Avatar className="h-10 w-10 rounded-xl">
                <AvatarImage src={activity.user_details.profile_picture} />
                <AvatarFallback className="rounded-xl text-sm">{userInitial}</AvatarFallback>
              </Avatar>
            ) : (
              <span className={config.color}>{config.icon}</span>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate flex items-center gap-2">
                <span className="truncate">{activity.object_repr || t('common.actions') || 'Action effectuée'}</span>
                <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0 h-4 font-normal flex-shrink-0", config.bg, config.color)}>
                  {config.label}
                </Badge>
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-0.5">
                <span className="flex items-center gap-1"><User className="h-3 w-3" />{userName}</span>
                <span className="text-muted-foreground/30">•</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatDistanceToNow(new Date(activity.created_at), { addSuffix: true, locale: dateLocale })}</span>
                <span className="text-muted-foreground/30">•</span>
                <span className="text-muted-foreground/70">{activityTime}</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setIsExpanded(!isExpanded)}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
          {isExpanded && activity.data && (
            <div className="mt-2 p-2 rounded-lg bg-muted/30 text-xs text-muted-foreground space-y-1 animate-fadeIn">
              {Object.entries(activity.data).slice(0, 3).map(([key, value]) => (
                <div key={key} className="flex items-center gap-2"><span className="font-medium">{key}:</span><span className="truncate">{String(value)}</span></div>
              ))}
            </div>
          )}
        </div>
      </div>
      {!isLast && <Separator className="mx-3 w-auto opacity-30" />}
    </>
  );
});

ActivityItem.displayName = 'ActivityItem';

// ============================================
// ACTIVITY FILTERS
// ============================================
const ActivityFilters: React.FC<{
  filter: ActivityFilter;
  onFilterChange: (filter: ActivityFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
}> = ({ filter, onFilterChange, searchQuery, onSearchChange, totalCount }) => {
  const { t } = useTranslation();
  
  const filters: { value: ActivityFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'all', label: t('dashboard.activity.filters.all') || 'Toutes', icon: <Activity className="h-3.5 w-3.5" /> },
    { value: 'create', label: t('dashboard.activity.filters.create') || 'Créations', icon: <FileText className="h-3.5 w-3.5" /> },
    { value: 'update', label: t('dashboard.activity.filters.update') || 'Modifications', icon: <Edit className="h-3.5 w-3.5" /> },
    { value: 'delete', label: t('dashboard.activity.filters.delete') || 'Suppressions', icon: <Trash2 className="h-3.5 w-3.5" /> },
    { value: 'login', label: t('dashboard.activity.filters.login') || 'Connexions', icon: <LogIn className="h-3.5 w-3.5" /> },
    { value: 'rental', label: t('dashboard.activity.filters.rental') || 'Locations', icon: <ShoppingBag className="h-3.5 w-3.5" /> },
    { value: 'sale', label: t('dashboard.activity.filters.sale') || 'Ventes', icon: <ShoppingCart className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {totalCount} {t('common.items') || 'élément'}{totalCount > 1 ? 's' : ''}
        </span>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t('dashboard.activity.search') || 'Rechercher une activité...'}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 h-9 bg-muted/30 border-0 focus-visible:ring-1"
        />
        {searchQuery && (
          <button onClick={() => onSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {filters.map((f) => (
          <Button
            key={f.value}
            variant={filter === f.value ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onFilterChange(f.value)}
            className={cn(
              "h-8 px-3 text-xs font-medium rounded-full transition-all",
              filter === f.value ? "shadow-md" : "hover:bg-muted/50 text-muted-foreground"
            )}
          >
            <span className="mr-1.5">{f.icon}</span>
            {f.label}
            {filter === f.value && <span className="ml-1.5 w-1.5 h-1.5 rounded-full bg-primary-foreground/50" />}
          </Button>
        ))}
      </div>
    </div>
  );
};

// ============================================
// VEHICLE FILTERS
// ============================================
const VehicleFiltersComponent: React.FC<{
  sort: VehicleSort;
  onSortChange: (sort: VehicleSort) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
}> = ({ sort, onSortChange, searchQuery, onSearchChange, totalCount }) => {
  const { t } = useTranslation();
  
  const sorts: { value: VehicleSort; label: string; icon: React.ReactNode }[] = [
    { value: 'popular', label: t('dashboard.popular.sort.popular') || 'Populaires', icon: <Heart className="h-3.5 w-3.5" /> },
    { value: 'rating', label: t('dashboard.popular.sort.rating') || 'Mieux notés', icon: <Star className="h-3.5 w-3.5" /> },
    { value: 'price', label: t('dashboard.popular.sort.price') || 'Prix', icon: <DollarSign className="h-3.5 w-3.5" /> },
    { value: 'recent', label: t('dashboard.popular.sort.recent') || 'Récents', icon: <Clock className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {totalCount} {t('common.items') || 'véhicule'}{totalCount > 1 ? 's' : ''}
        </span>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t('dashboard.popular.search') || 'Rechercher un véhicule...'}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 h-9 bg-muted/30 border-0 focus-visible:ring-1"
        />
        {searchQuery && (
          <button onClick={() => onSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {sorts.map((s) => (
          <Button
            key={s.value}
            variant={sort === s.value ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onSortChange(s.value)}
            className={cn(
              "h-8 px-3 text-xs font-medium rounded-full transition-all",
              sort === s.value ? "shadow-md" : "hover:bg-muted/50 text-muted-foreground"
            )}
          >
            <span className="mr-1.5">{s.icon}</span>
            {s.label}
            {sort === s.value && <span className="ml-1.5 w-1.5 h-1.5 rounded-full bg-primary-foreground/50" />}
          </Button>
        ))}
      </div>
    </div>
  );
};

// ============================================
// VEHICLE SKELETON
// ============================================
const VehicleSkeletonList: React.FC<{ count?: number }> = ({ count = 5 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-xl animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
          <Skeleton className="h-7 w-7 rounded-full" />
          <Skeleton className="h-14 w-20 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </>
  );
};

// ============================================
// DASHBOARD PRINCIPAL
// ============================================
export const DashboardPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === 'en' ? enUS : fr;
  const navigate = useNavigate();
  const { user } = useAuth();
  const { can } = usePermissions();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');
  
  // États pour l'activité
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all');
  const [activitySearch, setActivitySearch] = useState('');
  const [visibleActivities, setVisibleActivities] = useState(5);
  
  // États pour les véhicules
  const [vehicleSort, setVehicleSort] = useState<VehicleSort>('popular');
  const [vehicleSearch, setVehicleSearch] = useState('');
  
  // Pagination pour les véhicules populaires
  const [popularPage, setPopularPage] = useState(1);
  const popularPageSize = 5;

  // ✅ Hook avec période
  const { 
    data: statsData, 
    isLoading: isLoadingStats, 
    error: statsError,
    refetch: refetchStats 
  } = useDashboardStats(selectedPeriod);

  // ✅ Récupération des véhicules populaires avec pagination
  const { 
    data: popularVehiclesData, 
    isLoading: isLoadingVehicles 
  } = usePopularVehicles({
    limit: popularPageSize,
    offset: (popularPage - 1) * popularPageSize,
  });

  // ✅ Extraction des données
  const popularVehicles = popularVehiclesData?.results || [];
  const totalPopularVehicles = popularVehiclesData?.count || 0;
  const totalPopularPages = Math.ceil(totalPopularVehicles / popularPageSize);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetchStats();
    setIsRefreshing(false);
  };

  // ============================================
  // FILTRAGE ACTIVITÉ
  // ============================================
  const filteredActivities = useMemo(() => {
    if (!statsData?.recent_activity) return [];
    let activities = statsData.recent_activity;
    if (activityFilter !== 'all') {
      activities = activities.filter((a) => (a.action?.toLowerCase() || '').includes(activityFilter));
    }
    if (activitySearch.trim()) {
      const q = activitySearch.toLowerCase().trim();
      activities = activities.filter((a) => 
        a.object_repr?.toLowerCase().includes(q) ||
        a.action?.toLowerCase().includes(q) ||
        a.model_name?.toLowerCase().includes(q) ||
        a.user_details?.full_name?.toLowerCase().includes(q) ||
        a.user_details?.username?.toLowerCase().includes(q)
      );
    }
    return activities;
  }, [statsData?.recent_activity, activityFilter, activitySearch]);

  const displayedActivities = useMemo(() => filteredActivities.slice(0, visibleActivities), [filteredActivities, visibleActivities]);
  const hasMoreActivities = filteredActivities.length > visibleActivities;

  // ============================================
  // FILTRAGE VÉHICULES
  // ============================================
  const filteredVehicles = useMemo(() => {
    let vehicles = [...popularVehicles];
    
    if (vehicleSearch.trim()) {
      const q = vehicleSearch.toLowerCase().trim();
      vehicles = vehicles.filter((v) =>
        v.full_name?.toLowerCase().includes(q) ||
        v.brand_name?.toLowerCase().includes(q) ||
        v.model_name?.toLowerCase().includes(q) ||
        v.license_plate?.toLowerCase().includes(q)
      );
    }
    
    switch (vehicleSort) {
      case 'popular':
        vehicles.sort((a, b) => (b.total_rentals || 0) - (a.total_rentals || 0));
        break;
      case 'rating':
        vehicles.sort((a, b) => parseFloat(b.rating.toString() || '0') - parseFloat(a.rating.toString() || '0'));
        break;
      case 'price':
        vehicles.sort((a, b) => parseFloat(a.rental_price_per_day.toString() || '0') - parseFloat(b.rental_price_per_day.toString() || '0'));
        break;
      case 'recent':
        vehicles.sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
        break;
    }
    return vehicles;
  }, [popularVehicles, vehicleSearch, vehicleSort]);

  // ============================================
  // STATISTIQUES - AVEC PERMISSIONS
  // ============================================
  const stats = [
    { 
      title: t('dashboard.stats.total_vehicles') || 'Total Véhicules', 
      value: statsData?.total_vehicles ?? 0, 
      icon: <Car className="h-5 w-5" />, 
      change: statsData?.changes?.vehicles ?? 0,
      color: 'blue',
      permission: 'view_vehicles'
    },
    { 
      title: t('dashboard.stats.total_users') || 'Utilisateurs', 
      value: statsData?.total_users ?? 0, 
      icon: <Users className="h-5 w-5" />, 
      change: statsData?.changes?.users ?? 0,
      color: 'emerald',
      permission: 'manage_users' // ✅ Seul l'admin voit les utilisateurs
    },
    { 
      title: t('dashboard.stats.active_rentals') || 'Locations en cours', 
      value: statsData?.active_rentals ?? 0, 
      icon: <Calendar className="h-5 w-5" />, 
      change: statsData?.changes?.rentals ?? 0,
      color: 'purple',
      permission: 'view_rentals'
    },
    { 
      title: t('dashboard.stats.total_sales') || 'Ventes totales', 
      value: statsData?.total_sales ?? 0, 
      icon: <ShoppingCart className="h-5 w-5" />, 
      change: statsData?.changes?.sales ?? 0,
      color: 'amber',
      permission: 'view_sales'
    },
    { 
      title: t('dashboard.stats.total_revenue') || 'Revenus totaux', 
      value: new Intl.NumberFormat('fr-FR').format(statsData?.total_revenue ?? 0) + ' FCFA', 
      icon: <DollarSign className="h-5 w-5" />, 
      change: statsData?.changes?.revenue ?? 0,
      color: 'teal',
      permission: 'view_analytics'
    },
    { 
      title: t('dashboard.stats.period_revenue') || `Revenus (${selectedPeriod === 'week' ? t('dashboard.period.week') || 'semaine' : selectedPeriod === 'month' ? t('dashboard.period.month') || 'mois' : t('dashboard.period.year') || 'année'})`, 
      value: new Intl.NumberFormat('fr-FR').format(statsData?.period_revenue ?? 0) + ' FCFA', 
      icon: <TrendingUp className="h-5 w-5" />, 
      change: statsData?.changes?.revenue ?? 0,
      color: 'cyan',
      permission: 'view_analytics'
    },
    { 
      title: t('dashboard.stats.pending_services') || 'Services en attente', 
      value: statsData?.pending_services ?? 0, 
      icon: <Wrench className="h-5 w-5" />, 
      change: statsData?.changes?.services ?? 0,
      color: 'rose',
      permission: 'manage_services'
    },
    { 
      title: t('dashboard.stats.occupation_rate') || "Taux d'occupation", 
      value: (statsData?.occupation_rate ?? 0) + '%', 
      icon: <Percent className="h-5 w-5" />, 
      change: 0,
      color: 'indigo',
      permission: 'view_analytics'
    },
  ];

  // ============================================
  // GESTIONNAIRES
  // ============================================
  const loadMoreActivities = useCallback(() => setVisibleActivities((p) => p + 5), []);
  
  const handlePopularPageChange = (page: number) => {
    setPopularPage(page);
    document.getElementById('popular-vehicles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (statsError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="space-y-2">
            <p>{t('error.general') || 'Erreur lors du chargement des données.'}</p>
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              {t('common.try_again') || 'Réessayer'}
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // ✅ FORMATAGE DE LA DATE ET DE L'HEURE
  const formattedDate = format(new Date(), 'EEEE d MMMM yyyy', { locale: dateLocale });
  const formattedTime = formatTime(new Date(), dateLocale);

  // ✅ Filtrer les statistiques selon les permissions
  const visibleStats = stats.filter(stat => {
    if (!stat.permission) return true;
    return can(stat.permission as any);
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* ============================================================
          EN-TÊTE
          ============================================================ */}
      <div className="relative text-center py-8">
        <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-primary-500/5 blur-2xl" />
        <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-violet-500/5 blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary-500/5 blur-3xl" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 mb-4">
            <Zap className="h-4 w-4 text-primary-500" />
            <span className="text-xs font-medium text-primary-600 dark:text-primary-400">
              {t('dashboard.live') || 'En direct'} • {t('dashboard.system_operational') || 'Système opérationnel'}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-violet-500 bg-clip-text text-transparent">
              {t('dashboard.title') || 'Tableau de bord'}
            </span>
          </h1>

          <div className="mt-3 flex flex-col items-center gap-1">
            <p className="text-muted-foreground text-sm md:text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary-400" />
              <span>
                {t('dashboard.welcome') || 'Bonjour'}, <span className="font-semibold text-foreground">{user?.full_name || user?.username || t('common.user') || 'Utilisateur'}</span>
              </span>
              <Sparkles className="h-4 w-4 text-primary-400" />
            </p>
            <p className="text-xs text-muted-foreground/60 flex items-center gap-2">
              <span>{formattedDate}</span>
              <span className="text-muted-foreground/30">•</span>
              <span>{formattedTime}</span>
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing} className="gap-2">
              <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
              {isRefreshing ? (t('common.loading') || 'Actualisation...') : (t('common.refresh') || 'Actualiser')}
            </Button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary-300 dark:to-primary-700" />
          <Award className="h-4 w-4 text-primary-400/50" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary-300 dark:to-primary-700" />
        </div>
      </div>

      {/* ============================================================
          PÉRIODE
          ============================================================ */}
      <div className="flex justify-center">
        <div className="flex items-center gap-2 p-1 bg-muted/30 rounded-xl">
          {['week', 'month', 'year'].map((period) => (
            <Button 
              key={period} 
              variant={selectedPeriod === period ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => setSelectedPeriod(period as any)} 
              className={cn("rounded-lg px-5 transition-all", selectedPeriod === period && "shadow-md")}
            >
              {period === 'week' ? t('dashboard.period.week') || 'Cette semaine' : 
               period === 'month' ? t('dashboard.period.month') || 'Ce mois' : 
               t('dashboard.period.year') || 'Cette année'}
            </Button>
          ))}
        </div>
      </div>

      {/* ============================================================
          STATISTIQUES - AVEC PERMISSIONS
          ============================================================ */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {visibleStats.map((stat, index) => (
          <StatCard key={index} {...stat} loading={isLoadingStats} />
        ))}
      </div>

      {/* ============================================================
          ACTIVITÉ & VÉHICULES
          ============================================================ */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* ✅ Activité récente - Visible par tous */}
        <PermissionGuard permission="view_analytics" fallback={
          <Card className="border-0 shadow-lg overflow-hidden">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Shield className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-sm text-muted-foreground">
                {t('dashboard.permission.analytics_required') || 'Vous n\'avez pas les permissions pour voir les activités.'}
              </p>
            </CardContent>
          </Card>
        }>
          <Card className="border-0 shadow-lg overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-violet-500 to-primary-500" />
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-5 bg-gradient-to-br from-primary-400 to-violet-400" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full opacity-5 bg-gradient-to-tr from-violet-400 to-purple-400" />

            <CardHeader className="relative space-y-1 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Activity className="h-5 w-5 text-primary-500" />
                    {t('dashboard.activity.title') || 'Activité récente'}
                  </CardTitle>
                  <CardDescription>
                    {t('dashboard.activity.subtitle') || 'Suivi en temps réel des actions'}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs font-normal">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
                    {t('dashboard.activity.live') || 'En direct'}
                  </Badge>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/activity" className="gap-1 text-xs">
                      {t('common.see_all') || 'Voir tout'} <ChevronRight className="h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </div>
              <ActivityFilters
                filter={activityFilter}
                onFilterChange={setActivityFilter}
                searchQuery={activitySearch}
                onSearchChange={setActivitySearch}
                totalCount={filteredActivities.length}
              />
            </CardHeader>

            <CardContent className="relative">
              <div className="relative">
                <div className="absolute -top-2 -right-2 z-10">
                  <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-primary-500/10 text-primary-600 dark:bg-primary-500/20 dark:text-primary-400 border-primary-200 dark:border-primary-800">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1.5" />
                    {filteredActivities.length} {t('dashboard.activity.live') || 'en direct'}
                  </Badge>
                </div>

                <div className="h-[420px] overflow-y-auto pr-2 space-y-1 custom-scrollbar p-2">
                  {isLoadingStats ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                        <Skeleton className="h-10 w-10 rounded-xl" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="h-3 w-1/2" />
                        </div>
                        <Skeleton className="h-6 w-16 rounded-full" />
                      </div>
                    ))
                  ) : displayedActivities.length > 0 ? (
                    <>
                      {filteredActivities.length > visibleActivities && (
                        <div className="flex items-center justify-center gap-2 py-2 text-xs text-muted-foreground/60">
                          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-muted" />
                          <span className="flex items-center gap-1.5">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                            {filteredActivities.length - visibleActivities} {t('dashboard.activity.new_activities') || 'nouvelles activités'}
                          </span>
                          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-muted" />
                        </div>
                      )}
                      {displayedActivities.map((activity, index) => (
                        <ActivityItem key={activity.id || index} activity={activity} index={index} isLast={index === displayedActivities.length - 1} />
                      ))}
                      {hasMoreActivities && (
                        <div className="relative mt-2">
                          <div className="absolute inset-x-0 -top-6 h-12 bg-gradient-to-b from-transparent to-background pointer-events-none" />
                          <Button variant="outline" size="sm" onClick={loadMoreActivities} className="w-full gap-2 text-xs font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-md group">
                            <span className="flex items-center gap-1.5">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                              {Math.min(5, filteredActivities.length - visibleActivities)} {t('dashboard.activity.additional') || 'activités supplémentaires'}
                            </span>
                            <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5" />
                          </Button>
                        </div>
                      )}
                      {!hasMoreActivities && filteredActivities.length > 5 && (
                        <div className="flex items-center gap-3 py-4">
                          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-muted" />
                          <span className="text-[10px] text-muted-foreground/40 font-medium tracking-wider uppercase">
                            {t('dashboard.activity.end_of_list') || 'Fin de la liste'}
                          </span>
                          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-muted" />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground animate-fadeIn">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary-500/5 rounded-full blur-2xl" />
                        <div className="relative p-6 rounded-full bg-muted/30 mb-4">
                          {activitySearch || activityFilter !== 'all' ? <Search className="h-10 w-10 opacity-30" /> : <Activity className="h-10 w-10 opacity-30" />}
                        </div>
                      </div>
                      <p className="text-sm font-medium">
                        {activitySearch || activityFilter !== 'all' ? t('dashboard.activity.no_activity_found') || 'Aucune activité trouvée' : t('dashboard.activity.no_activity') || 'Aucune activité pour le moment'}
                      </p>
                      <p className="text-xs text-muted-foreground/60 mt-1 max-w-xs text-center">
                        {activitySearch || activityFilter !== 'all' 
                          ? t('dashboard.activity.no_activity_match') || 'Aucune activité ne correspond à vos critères'
                          : t('dashboard.activity.no_activity') || 'Les actions apparaîtront ici en temps réel'}
                      </p>
                      {(activityFilter !== 'all' || activitySearch) && (
                        <Button variant="ghost" size="sm" onClick={() => { setActivityFilter('all'); setActivitySearch(''); }} className="mt-4 text-xs gap-1.5">
                          <RefreshCw className="h-3 w-3" /> {t('dashboard.activity.reset_filters') || 'Réinitialiser les filtres'}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </PermissionGuard>

        {/* ✅ Véhicules populaires - Visible par tous */}
        <Card className="border-0 shadow-lg overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500" />
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-5 bg-gradient-to-br from-amber-400 to-orange-400" />
          <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full opacity-5 bg-gradient-to-tr from-orange-400 to-amber-400" />

          <CardHeader className="space-y-1 p-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Star className="h-5 w-5 text-amber-500" />
                  {t('dashboard.popular.title') || 'Véhicules populaires'}
                </CardTitle>
                <CardDescription>
                  {t('dashboard.popular.subtitle') || 'Les plus recherchés du moment'}
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-xs font-normal">
                <Heart className="h-3 w-3 mr-1 text-rose-500" />
                {t('dashboard.popular.top') || 'Top'} {totalPopularVehicles}
              </Badge>
            </div>
            <VehicleFiltersComponent
              sort={vehicleSort}
              onSortChange={setVehicleSort}
              searchQuery={vehicleSearch}
              onSearchChange={setVehicleSearch}
              totalCount={filteredVehicles.length}
            />
          </CardHeader>

          <CardContent>
            <div className="relative" id="popular-vehicles">
              <div className="absolute -top-2 -right-2 z-10">
                <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-amber-200 dark:border-amber-800">
                  <Heart className="h-3 w-3 mr-1 fill-amber-500 text-amber-500" />
                  {t('dashboard.popular.top') || 'Top'} {totalPopularVehicles}
                </Badge>
              </div>

              <div className="h-[420px] overflow-y-auto pr-2 space-y-1 custom-scrollbar p-2">
                {isLoadingVehicles ? (
                  <VehicleSkeletonList count={popularPageSize} />
                ) : filteredVehicles.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between px-1 py-1.5 text-[10px] text-muted-foreground/50">
                      <span>{t('dashboard.popular.page') || 'Page'} {popularPage} {t('pagination.of') || 'sur'} {totalPopularPages}</span>
                      <span className="flex items-center gap-1">
                        <span className="inline-block w-1 h-1 rounded-full bg-amber-400" />
                        {t('common.sort') || 'Trier par'}: {vehicleSort === 'popular' ? t('dashboard.popular.sort.popular') || 'Popularité' : vehicleSort === 'rating' ? t('dashboard.popular.sort.rating') || 'Note' : vehicleSort === 'price' ? t('dashboard.popular.sort.price') || 'Prix' : t('dashboard.popular.sort.recent') || 'Récence'}
                      </span>
                    </div>
                    {filteredVehicles.map((vehicle) => (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        variant="list"
                        showActions={false}
                        showStats={true}
                        onView={(id) => navigate(`/vehicles/${id}`)}
                        className="hover:scale-[1.01]"
                      />
                    ))}
                    
                    {totalPopularPages > 1 && (
                      <div className="mt-4 pt-4 border-t border-muted">
                        <Pagination
                          currentPage={popularPage}
                          totalPages={totalPopularPages}
                          totalItems={totalPopularVehicles}
                          pageSize={popularPageSize}
                          onPageChange={handlePopularPageChange}
                          showTotal={true}
                          showFirstLast={false}
                          showPageSizeSelector={false}
                          className="scale-90"
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-muted-foreground animate-fadeIn">
                    <div className="relative">
                      <div className="absolute inset-0 bg-amber-500/5 rounded-full blur-2xl" />
                      <div className="relative p-6 rounded-full bg-muted/30 mb-4">
                        {vehicleSearch ? <Search className="h-10 w-10 opacity-30" /> : <Car className="h-10 w-10 opacity-30" />}
                      </div>
                    </div>
                    <p className="text-sm font-medium">
                      {vehicleSearch ? t('dashboard.popular.no_vehicles_found') || 'Aucun véhicule trouvé' : t('dashboard.popular.no_vehicles') || 'Aucun véhicule disponible'}
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-1 max-w-xs text-center">
                      {vehicleSearch 
                        ? t('dashboard.popular.no_vehicles_match') || 'Aucun véhicule ne correspond à votre recherche'
                        : t('dashboard.popular.no_vehicles') || 'Les véhicules apparaîtront ici'}
                    </p>
                    {vehicleSearch && (
                      <Button variant="ghost" size="sm" onClick={() => setVehicleSearch('')} className="mt-4 text-xs gap-1.5">
                        <RefreshCw className="h-3 w-3" /> {t('dashboard.popular.clear_search') || 'Effacer la recherche'}
                      </Button>
                    )}
                  </div>
                )}
                
                <Button variant="ghost" size="sm" className="w-full mt-2" asChild>
                  <Link to="/vehicles" className="gap-1 text-xs">
                    {t('dashboard.popular.see_all') || 'Voir tous les véhicules'} <ChevronRight className="h-3 w-3" />
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ============================================================
          PIED DE PAGE
          ============================================================ */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-muted">
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} VehicleManager • {t('dashboard.footer.copyright') || 'Tous droits réservés'}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground/60">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {t('dashboard.footer.system_operational') || 'Système opérationnel'}
          </span>
          <span className="text-muted-foreground/30">|</span>
          <span>{t('dashboard.footer.version') || 'Version'} 2.4.0</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;