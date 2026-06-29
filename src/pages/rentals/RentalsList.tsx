// src/pages/rentals/RentalsList.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plus, RefreshCw, AlertCircle, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RentalCard } from '@/components/rentals/RentalCard';
import { RentalFilters } from '@/components/rentals/RentalFilters';
import { RentalStats } from '@/components/rentals/RentalStats';
import { Pagination } from '@/components/common/Pagination';
import { useRentals, useRentalStats } from '@/hooks/useRentals';
import { PermissionGuard } from '@/components/auth/PermissionGuard';
import { cn } from '@/lib/utils';

export const RentalsList: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isLoading, error, refetch } = useRentals({
    ...filters,
    limit,
    offset: (page - 1) * limit,
    ordering: '-created_at',
  });

  const { data: stats, isLoading: statsLoading } = useRentalStats();

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleResetFilters = () => {
    setFilters({});
    setPage(1);
  };

  const handleAction = (action: string, rental: any) => {
    if (action === 'view') {
      navigate(`/rentals/${rental.id}`);
    }
  };

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Erreur lors du chargement des locations. Veuillez réessayer.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Locations</h1>
          <p className="text-muted-foreground">
            Gérez toutes vos locations de véhicules
          </p>
        </div>
        <PermissionGuard permission="create_rentals">
          <Button onClick={() => navigate('/rentals/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle location
          </Button>
        </PermissionGuard>
      </div>

      {/* Statistiques */}
      <RentalStats data={stats} isLoading={statsLoading} />

      {/* Filtres */}
      <RentalFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
        isLoading={isLoading}
      />

      {/* Liste */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-48 rounded-xl bg-muted/50 animate-pulse" />
          ))}
        </div>
      ) : data?.results?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="p-6 rounded-full bg-muted/30 mb-4">
            <CalendarCheck className="h-10 w-10 text-muted-foreground/50" />
          </div>
          <h3 className="text-lg font-medium">Aucune location</h3>
          <p className="text-sm text-muted-foreground max-w-sm mt-1">
            {Object.keys(filters).length > 0
              ? 'Aucune location ne correspond à vos critères de recherche.'
              : 'Commencez par créer votre première location.'}
          </p>
          {Object.keys(filters).length > 0 && (
            <Button variant="outline" onClick={handleResetFilters} className="mt-4">
              Réinitialiser les filtres
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data?.results.map((rental) => (
              <RentalCard
                key={rental.id}
                rental={rental}
                variant="grid"
                onAction={handleAction}
              />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={Math.ceil((data?.count || 0) / limit)}
            totalItems={data?.count}
            pageSize={limit}
            onPageChange={setPage}
            showTotal
          />
        </>
      )}
    </div>
  );
};