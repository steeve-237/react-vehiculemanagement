// src/pages/vehicles/VehiclesList.tsx
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Plus, 
  List, 
  LayoutGrid, 
  Filter, 
  X, 
  ChevronDown,
  Sparkles,
  Car,
  TrendingUp,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { useVehicles, useDeleteVehicle, useBrands, useCategories } from '@/hooks/useVehicles';
import { usePagination } from '@/hooks/usePagination';
import { usePermissions } from '@/hooks/usePermissions';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { VehicleFilters } from '@/components/vehicles/VehicleFilters';
import { VehicleStats } from '@/components/vehicles/VehicleStats';
import { VehicleEmptyState } from '@/components/vehicles/VehicleEmptyState';
import { VehicleSkeleton } from '@/components/vehicles/VehicleSkeleton';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Pagination } from '@/components/common/Pagination';
import { PermissionGuard } from '@/components/auth/PermissionGuard';
import { cn } from '@/lib/utils';
import type { VehicleFilters as VehicleFiltersType } from '@/api/types';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { toast } from 'sonner';

type ViewMode = 'grid' | 'list' | 'compact';

export const VehiclesList: React.FC = () => {
  const { t } = useTranslation();
  const { can} = usePermissions();
  const [filters, setFilters] = useState<VehicleFiltersType>({});
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const isMobile = useMediaQuery('(max-width: 640px)');
  const isTablet = useMediaQuery('(max-width: 1024px)');

  useEffect(() => {
    if (isMobile) {
      setViewMode('compact');
    } else if (isTablet) {
      setViewMode('list');
    } else {
      setViewMode('grid');
    }
  }, [isMobile, isTablet]);

  const {
    currentPage,
    pageSize,
    offset,
    totalPages,
    totalItems,
    goToPage,
    setPageSize,
    setTotalItems,
  } = usePagination({
    pageSize: isMobile ? 8 : 12,
    urlParamKey: 'page',
    initialPage: 1,
  });

  const { 
    data, 
    isLoading, 
    error, 
    refetch,
    isFetching,
  } = useVehicles({
    ...filters,
    limit: pageSize,
    offset: offset,
  });

  useEffect(() => {
    if (data?.count !== undefined) {
      setTotalItems(data.count);
    }
  }, [data?.count, setTotalItems]);

  const { data: brands } = useBrands();
  const { data: categories } = useCategories();
  const deleteVehicle = useDeleteVehicle();

  const handleFilterChange = useCallback((newFilters: VehicleFiltersType) => {
    setFilters(newFilters);
    goToPage(1);
  }, [goToPage]);

  const handleResetFilters = useCallback(() => {
    setFilters({});
    goToPage(1);
  }, [goToPage]);

  const handleDelete = useCallback(async (id: number) => {
    // ✅ Vérification des permissions avant suppression
    if (!can('manage_vehicles')) {
      toast.error(t('common.permission_denied') || 'Vous n\'avez pas les droits pour supprimer ce véhicule');
      return;
    }
    if (window.confirm(t('common.confirm_delete') || 'Êtes-vous sûr de vouloir supprimer ce véhicule ?')) {
      await deleteVehicle.mutateAsync(id);
      refetch();
    }
  }, [deleteVehicle, refetch, t, can]);

  const handlePageChange = useCallback((page: number) => {
    goToPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [goToPage]);

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
    goToPage(1);
  }, [setPageSize, goToPage]);

  const isLoadingData = isLoading || isFetching;

  const activeFilterCount = useMemo(() => {
    return Object.keys(filters).filter(k => filters[k as keyof VehicleFiltersType]).length;
  }, [filters]);

  const gridCols = useMemo(() => {
    if (isMobile) return 'grid-cols-1';
    if (isTablet) return 'grid-cols-2';
    return 'grid-cols-3 xl:grid-cols-4';
  }, [isMobile, isTablet]);

  if (error) {
    return (
      <Alert variant="destructive" className="max-w-2xl mx-auto mt-8">
        <AlertDescription className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>{t('common.error') || 'Erreur lors du chargement des véhicules.'}</span>
          <Button variant="outline" size="sm" onClick={() => refetch()} className="w-full sm:w-auto">
            {t('common.try_again') || 'Réessayer'}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 animate-fadeIn px-3 sm:px-0">
      {/* ============================================================
          EN-TÊTE
          ============================================================ */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600/10 via-primary-500/5 to-violet-600/10 dark:from-primary-900/30 dark:via-primary-800/20 dark:to-violet-900/30 border border-primary-200/30 dark:border-primary-800/30 p-5 sm:p-8">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary-400/10 dark:bg-primary-400/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-violet-400/10 dark:bg-violet-400/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary-300/5 dark:bg-primary-300/5 blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-60" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 dark:bg-primary-500/20 border border-primary-200/30 dark:border-primary-800/30 mb-3">
            <Car className="h-3.5 w-3.5 text-primary-500" />
            <span className="text-[10px] sm:text-xs font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wider">
              {t('vehicles.manage_fleet') || 'Gestion de flotte'}
            </span>
            <Sparkles className="h-3 w-3 text-primary-400 animate-pulse" />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary-700 via-primary-600 to-violet-600 dark:from-primary-400 dark:via-primary-300 dark:to-violet-400 bg-clip-text text-transparent">
              {t('vehicles.title') || 'Véhicules'}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mt-1.5 font-medium">
            {t('vehicles.subtitle') || 'Gérez votre flotte de véhicules'}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4 pt-4 border-t border-primary-200/30 dark:border-primary-800/30">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary-500/10 dark:bg-primary-500/20">
                <Car className="h-6 w-6 sm:h-7 sm:w-7 text-primary-500" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  {data?.count !== undefined ? data.count : '...'}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                  {t('vehicles.total') || 'au total'}
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-10 w-px bg-muted-foreground/20" />

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20">
                <TrendingUp className="h-6 w-6 sm:h-7 sm:w-7 text-emerald-500" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  {data?.results?.length || 0}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                  {t('common.showing') || 'affichés'}
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-10 w-px bg-muted-foreground/20" />

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 dark:bg-blue-500/20">
                <Calendar className="h-6 w-6 sm:h-7 sm:w-7 text-blue-500" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                  {new Date().toLocaleDateString('fr-FR', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                  {t('common.date') || 'Date'}
                </div>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <>
                <div className="hidden sm:block h-10 w-px bg-muted-foreground/20" />
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 dark:bg-amber-500/20">
                    <Filter className="h-6 w-6 sm:h-7 sm:w-7 text-amber-500" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                      {activeFilterCount}
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                      {t('vehicles.filters') || 'filtres actifs'}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* ✅ Bouton Ajouter - Uniquement si permission manage_vehicles */}
          <PermissionGuard permission="manage_vehicles">
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
              <Button 
                asChild 
                className="group relative gap-2 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transition-all duration-300 hover:scale-105 active:scale-95 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white border-0"
              >
                <Link to="/vehicles/new">
                  <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                  <span className="hidden sm:inline font-medium">
                    {t('vehicles.add') || 'Ajouter un véhicule'}
                  </span>
                  <span className="sm:hidden font-medium">
                    {t('vehicles.new') || 'Nouveau'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>
              </Button>
            </div>
          </PermissionGuard>
        </div>
      </div>

      {/* ============================================
          STATISTIQUES
          ============================================ */}
      <div className="overflow-x-auto -mx-3 px-3 sm:mx-0 sm:px-0">
        <VehicleStats filters={filters} />
      </div>

      {/* ============================================
          BARRE D'OUTILS
          ============================================ */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl bg-muted/30 dark:bg-muted/10 border border-muted/30 dark:border-muted/20 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            variant={isFilterOpen ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={cn(
              "gap-1.5 sm:gap-2 text-xs sm:text-sm transition-all duration-300",
              isFilterOpen && "shadow-lg shadow-primary-500/20"
            )}
          >
            <Filter className={cn(
              "h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300",
              isFilterOpen && "text-primary-500"
            )} />
            <span className="hidden xs:inline font-medium">
              {t('vehicles.filters') || 'Filtres'}
            </span>
            {activeFilterCount > 0 && (
              <span className="flex items-center justify-center h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary-500/20 text-[9px] sm:text-[10px] font-bold text-primary-600 dark:text-primary-400">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown className={cn(
              "h-3 w-3 transition-transform duration-300",
              isFilterOpen && "rotate-180"
            )} />
          </Button>
          
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetFilters}
              className="gap-1 text-[10px] sm:text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3 w-3" />
              <span className="hidden xs:inline">{t('vehicles.reset') || 'Réinitialiser'}</span>
            </Button>
          )}

          <span className="hidden sm:inline text-xs text-muted-foreground/60 px-2 py-0.5 rounded-full bg-muted/50">
            {data?.count || 0} {t('common.items') || 'éléments'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-muted/50 dark:bg-muted/30 border border-muted/30">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className={cn(
                "h-7 w-7 sm:h-8 sm:w-8 p-0 rounded-md transition-all duration-300",
                viewMode === 'grid' && "shadow-md shadow-primary-500/20"
              )}
              aria-label={t('vehicles.view_mode.grid') || 'Grille'}
            >
              <LayoutGrid className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className={cn(
                "h-7 w-7 sm:h-8 sm:w-8 p-0 rounded-md transition-all duration-300",
                viewMode === 'list' && "shadow-md shadow-primary-500/20"
              )}
              aria-label={t('vehicles.view_mode.list') || 'Liste'}
            >
              <List className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Button>
          </div>

          {!isMobile && (
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="text-[10px] text-muted-foreground/70 font-medium">
                {t('vehicles.show') || 'Afficher'}
              </span>
              <div className="relative">
                <select
                  value={pageSize}
                  onChange={(e) => handlePageSizeChange(parseInt(e.target.value))}
                  className="h-7 sm:h-8 rounded-md border-0 bg-muted/50 dark:bg-muted/20 px-2 pr-7 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-primary-500/50 appearance-none cursor-pointer transition-all hover:bg-muted/70"
                >
                  {[8, 12, 24, 48].map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
              </div>
              <span className="text-[10px] text-muted-foreground/50">
                {t('vehicles.per_page') || 'par page'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ============================================
          FILTRES
          ============================================ */}
      <div className={cn(
        "transition-all duration-300 overflow-hidden",
        isFilterOpen ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="p-4 rounded-xl bg-muted/20 dark:bg-muted/10 border border-muted/30">
          <VehicleFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            brands={brands}
            categories={categories}
            isLoading={isLoadingData}
          />
        </div>
      </div>

      {/* ============================================
          GRILLE
          ============================================ */}
      {isLoadingData ? (
        <VehicleSkeleton count={pageSize} variant={isMobile ? 'compact' : viewMode as any} />
      ) : data?.results?.length === 0 ? (
        <VehicleEmptyState 
          hasFilters={activeFilterCount > 0} 
          onReset={handleResetFilters} 
        />
      ) : (
        <>
          {viewMode === 'grid' && !isMobile ? (
            <div className={cn("grid gap-3 sm:gap-4 md:gap-5", gridCols)}>
              {data?.results?.map((vehicle, index) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  onDelete={can('manage_vehicles') ? handleDelete : undefined}
                  variant="grid"
                  animate
                  index={index}
                />
              ))}
            </div>
          ) : viewMode === 'list' && !isMobile ? (
            <div className="space-y-2 sm:space-y-3">
              {data?.results?.map((vehicle, index) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  onDelete={can('manage_vehicles') ? handleDelete : undefined}
                  variant="list"
                  animate
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-1.5">
              {data?.results?.map((vehicle, index) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  onDelete={can('manage_vehicles') ? handleDelete : undefined}
                  variant="compact"
                  animate
                  index={index}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* ============================================
          PAGINATION
          ============================================ */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          showTotal={!isMobile}
          showFirstLast={!isMobile}
          showPageSizeSelector={false}
          siblingCount={isMobile ? 0 : 1}
          isLoading={isLoadingData}
          className="mt-4 sm:mt-6"
          size={isMobile ? 'sm' : 'md'}
          variant={isMobile ? 'compact' : 'default'}
        />
      )}
    </div>
  );
};

export default VehiclesList;