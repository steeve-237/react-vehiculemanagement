import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Plus, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface VehicleEmptyStateProps {
  hasFilters?: boolean;
  onReset?: () => void;
  className?: string;
}

export const VehicleEmptyState: React.FC<VehicleEmptyStateProps> = ({
  hasFilters = false,
  onReset,
  className,
}) => {
  return (
    <Card className={cn("border-dashed bg-muted/20", className)}>
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-primary-500/5 rounded-full blur-2xl" />
          <div className="relative p-6 rounded-full bg-muted/30 mb-4">
            {hasFilters ? (
              <Search className="h-10 w-10 text-muted-foreground/50" />
            ) : (
              <Car className="h-10 w-10 text-muted-foreground/50" />
            )}
          </div>
        </div>

        <h3 className="text-lg font-medium">
          {hasFilters ? 'Aucun véhicule trouvé' : 'Aucun véhicule disponible'}
        </h3>

        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          {hasFilters
            ? 'Aucun véhicule ne correspond à vos critères de recherche. Essayez de modifier vos filtres.'
            : 'Commencez par ajouter votre premier véhicule à la flotte.'}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-4">
          {hasFilters && onReset && (
            <Button variant="outline" onClick={onReset}>
              <Filter className="h-4 w-4 mr-2" />
              Réinitialiser les filtres
            </Button>
          )}
          <Button asChild>
            <Link to="/vehicles/new">
              <Plus className="h-4 w-4 mr-2" />
              Ajouter un véhicule
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};