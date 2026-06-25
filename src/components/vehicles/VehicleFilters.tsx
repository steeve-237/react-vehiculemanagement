import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  X, 
  SlidersHorizontal,
  RotateCcw,
  CheckCircle,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { VehicleFilters as VehicleFiltersType } from '@/api/types';
import {
  VEHICLE_STATUS_LABELS,
  FUEL_LABELS,
  TRANSMISSION_LABELS,
  type FuelType,
  type TransmissionType,
  type VehicleStatus,
} from '@/api/types';

interface VehicleFiltersProps {
  filters: VehicleFiltersType;
  onFilterChange: (filters: VehicleFiltersType) => void;
  onReset: () => void;
  brands?: any[];
  categories?: any[];
  className?: string;
  isLoading?: boolean;
}

// ✅ Configuration des statuts avec les labels centralisés
const STATUS_OPTIONS = [
  { value: 'all', label: 'Tous' },
  ...Object.entries(VEHICLE_STATUS_LABELS).map(([value, label]) => ({
    value,
    label,
  })),
];

// ✅ Configuration des carburants
const FUEL_OPTIONS = [
  { value: 'all', label: 'Tous' },
  ...Object.entries(FUEL_LABELS).map(([value, label]) => ({
    value,
    label,
  })),
];

// ✅ Configuration des transmissions
const TRANSMISSION_OPTIONS = [
  { value: 'all', label: 'Toutes' },
  ...Object.entries(TRANSMISSION_LABELS).map(([value, label]) => ({
    value,
    label,
  })),
];

export const VehicleFilters: React.FC<VehicleFiltersProps> = ({
  filters,
  onFilterChange,
  onReset,
  brands = [],
  categories = [],
  className,
  isLoading = false,
}) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<VehicleFiltersType>({});

  // ✅ Synchronisation : quand les filtres parents changent
  useEffect(() => {
    if (!isSheetOpen) {
      setLocalFilters({ ...filters });
    }
  }, [filters, isSheetOpen]);

  // ✅ Quand le Sheet s'ouvre, on copie les filtres parents
  useEffect(() => {
    if (isSheetOpen) {
      setLocalFilters({ ...filters });
    }
  }, [isSheetOpen]);

  // ✅ Gestionnaire de changement générique
  const handleChange = (key: keyof VehicleFiltersType, value: any) => {
    const newFilters = { ...filters };
    
    if (value === 'all' || value === '' || value === undefined || value === null) {
      delete newFilters[key];
    } else {
      newFilters[key] = value;
    }
    
    onFilterChange(newFilters);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const newFilters = { ...filters };
    if (value) {
      newFilters.search = value;
    } else {
      delete newFilters.search;
    }
    onFilterChange(newFilters);
  };

  const handleLocalChange = (key: keyof VehicleFiltersType, value: any) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    const appliedFilters: VehicleFiltersType = {};
    
    // ✅ Appliquer tous les filtres avec des valeurs valides
    if (localFilters.status ) {
      appliedFilters.status = localFilters.status as VehicleStatus;
    }
    if (localFilters.brand ) {
      appliedFilters.brand = localFilters.brand;
    }
    if (localFilters.category ) {
      appliedFilters.category = localFilters.category;
    }
    if (localFilters.fuel_type ) {
      appliedFilters.fuel_type = localFilters.fuel_type as FuelType;
    }
    if (localFilters.transmission ) {
      appliedFilters.transmission = localFilters.transmission as TransmissionType;
    }
    if (localFilters.minPrice !== undefined && localFilters.minPrice !== null && localFilters.minPrice !== undefined) {
      appliedFilters.minPrice = Number(localFilters.minPrice);
    }
    if (localFilters.maxPrice !== undefined && localFilters.maxPrice !== null && localFilters.maxPrice !== undefined) {
      appliedFilters.maxPrice = Number(localFilters.maxPrice);
    }
    if (localFilters.is_available !== undefined) {
      appliedFilters.is_available = localFilters.is_available;
    }
    if (localFilters.is_featured !== undefined) {
      appliedFilters.is_featured = localFilters.is_featured;
    }
    
    // ✅ Conserver la recherche
    if (filters.search) {
      appliedFilters.search = filters.search;
    }
    
    onFilterChange(appliedFilters);
    setIsSheetOpen(false);
  };

  const resetFilters = () => {
    setLocalFilters({});
    onReset();
    setIsSheetOpen(false);
  };

  // ✅ Compter les filtres actifs
  const activeFiltersCount = useMemo(() => {
    return Object.entries(filters).filter(([key, value]) => {
      if (key === 'search') return !!value;
      if (key === 'brand' || key === 'category') return value !== undefined && value !== null;
      if (key === 'status' || key === 'fuel_type' || key === 'transmission') {
        return value !== undefined && value !== 'all' && value !== '';
      }
      if (key === 'minPrice' || key === 'maxPrice') {
        return value !== undefined && value !== null && value !== '';
      }
      return value !== undefined && value !== null && value !== '' && value !== 'all';
    }).length;
  }, [filters]);

  // ✅ Fonctions de récupération des noms
  const getBrandName = (id: number | undefined) => {
    if (!brands || !Array.isArray(brands) || id === undefined) return null;
    const found = brands.find((b: any) => Number(b.id) === Number(id));
    return found ? found.name : null;
  };

  const getCategoryName = (id: number | undefined) => {
    if (!categories || !Array.isArray(categories) || id === undefined) return null;
    const found = categories.find((c: any) => Number(c.id) === Number(id));
    return found ? found.name : null;
  };

  // ✅ Rendu des filtres actifs
  const renderActiveFilters = () => {
    const items = [];
    
    if (filters.search) {
      items.push(
        <Badge key="search" variant="secondary" className="gap-1">
          🔍 {filters.search}
          <button onClick={() => handleChange('search', '')}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    if (filters.status) {
      const statusLabel = VEHICLE_STATUS_LABELS[filters.status as VehicleStatus] || filters.status;
      items.push(
        <Badge key="status" variant="secondary" className="gap-1">
          {statusLabel}
          <button onClick={() => handleChange('status', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    const brandName = getBrandName(filters.brand);
    if (brandName) {
      items.push(
        <Badge key="brand" variant="secondary" className="gap-1">
          🏷️ {brandName}
          <button onClick={() => handleChange('brand', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    const categoryName = getCategoryName(filters.category);
    if (categoryName) {
      items.push(
        <Badge key="category" variant="secondary" className="gap-1">
          📁 {categoryName}
          <button onClick={() => handleChange('category', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    if (filters.fuel_type ) {
      const fuelLabel = FUEL_LABELS[filters.fuel_type as FuelType] || filters.fuel_type;
      items.push(
        <Badge key="fuel" variant="secondary" className="gap-1">
          ⛽ {fuelLabel}
          <button onClick={() => handleChange('fuel_type', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    if (filters.transmission) {
      const transLabel = TRANSMISSION_LABELS[filters.transmission as TransmissionType] || filters.transmission;
      items.push(
        <Badge key="transmission" variant="secondary" className="gap-1">
          ⚙️ {transLabel}
          <button onClick={() => handleChange('transmission', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    if (filters.minPrice !== undefined && filters.minPrice !== null && filters.minPrice !== undefined) {
      items.push(
        <Badge key="minPrice" variant="secondary" className="gap-1">
          💰 ≥ {Number(filters.minPrice).toLocaleString()} FCFA
          <button onClick={() => handleChange('minPrice', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    if (filters.maxPrice !== undefined && filters.maxPrice !== null && filters.maxPrice !== undefined) {
      items.push(
        <Badge key="maxPrice" variant="secondary" className="gap-1">
          💰 ≤ {Number(filters.maxPrice).toLocaleString()} FCFA
          <button onClick={() => handleChange('maxPrice', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    if (filters.is_available === true) {
      items.push(
        <Badge key="available" variant="secondary" className="gap-1">
          ✅ Disponible uniquement
          <button onClick={() => handleChange('is_available', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    if (filters.is_featured === true) {
      items.push(
        <Badge key="featured" variant="secondary" className="gap-1">
          ⭐ À la une
          <button onClick={() => handleChange('is_featured', undefined)}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      );
    }
    
    return items;
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Barre de recherche et filtres */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un véhicule..."
            value={filters.search || ''}
            onChange={handleSearch}
            className="pl-9 h-10"
            disabled={isLoading}
          />
          {filters.search && (
            <button
              onClick={() => handleChange('search', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          {/* Filtre Statut rapide */}
          <Select
            value={filters.status || 'all'}
            onValueChange={(value) => handleChange('status', value === 'all' ? undefined : value)}
          >
            <SelectTrigger className="w-[140px] h-10">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Filtres avancés */}
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="h-10 gap-2 relative">
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Filtres</span>
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filtres avancés</SheetTitle>
                <SheetDescription>
                  Affinez votre recherche de véhicules
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Marque */}
                <div className="space-y-2">
                  <Label>Marque</Label>
                  <Select
                    value={localFilters.brand?.toString() || 'all'}
                    onValueChange={(value) => {
                      if (value === 'all') {
                        handleLocalChange('brand', undefined);
                      } else {
                        handleLocalChange('brand', parseInt(value));
                      }
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes les marques" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      {brands && Array.isArray(brands) && brands.map((brand) => (
                        <SelectItem key={brand.id} value={brand.id.toString()}>
                          {brand.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Catégorie */}
                <div className="space-y-2">
                  <Label>Catégorie</Label>
                  <Select
                    value={localFilters.category?.toString() || 'all'}
                    onValueChange={(value) => {
                      if (value === 'all') {
                        handleLocalChange('category', undefined);
                      } else {
                        handleLocalChange('category', parseInt(value));
                      }
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes les catégories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      {categories && Array.isArray(categories) && categories.map((category) => (
                        <SelectItem key={category.id} value={category.id.toString()}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Carburant */}
                <div className="space-y-2">
                  <Label>Type de carburant</Label>
                  <Select
                    value={localFilters.fuel_type || 'all'}
                    onValueChange={(value) => {
                      handleLocalChange('fuel_type', value === 'all' ? undefined : value);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Tous" />
                    </SelectTrigger>
                    <SelectContent>
                      {FUEL_OPTIONS.map((fuel) => (
                        <SelectItem key={fuel.value} value={fuel.value}>
                          {fuel.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Transmission */}
                <div className="space-y-2">
                  <Label>Transmission</Label>
                  <Select
                    value={localFilters.transmission || 'all'}
                    onValueChange={(value) => {
                      handleLocalChange('transmission', value === 'all' ? undefined : value);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes" />
                    </SelectTrigger>
                    <SelectContent>
                      {TRANSMISSION_OPTIONS.map((trans) => (
                        <SelectItem key={trans.value} value={trans.value}>
                          {trans.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Prix */}
                <div className="space-y-2">
                  <Label>Prix par jour (FCFA)</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={localFilters.minPrice || ''}
                      onChange={(e) => handleLocalChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
                      className="w-1/2"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={localFilters.maxPrice || ''}
                      onChange={(e) => handleLocalChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                      className="w-1/2"
                    />
                  </div>
                </div>

                <Separator />

                {/* Options */}
                <div className="space-y-2">
                  <Label>Options</Label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localFilters.is_available || false}
                        onChange={(e) => handleLocalChange('is_available', e.target.checked)}
                        className="h-4 w-4 rounded border-muted-foreground text-primary focus:ring-primary"
                      />
                      <span className="text-sm">Uniquement disponible</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={localFilters.is_featured || false}
                        onChange={(e) => handleLocalChange('is_featured', e.target.checked)}
                        className="h-4 w-4 rounded border-muted-foreground text-primary focus:ring-primary"
                      />
                      <span className="text-sm">À la une uniquement</span>
                    </label>
                  </div>
                </div>

                <Separator />

                <div className="flex gap-2">
                  <Button onClick={resetFilters} variant="outline" className="flex-1 gap-2">
                    <RotateCcw className="h-4 w-4" />
                    Réinitialiser
                  </Button>
                  <Button onClick={applyFilters} className="flex-1 gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Appliquer
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Filtres actifs */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 p-2 rounded-lg bg-muted/30">
          <span className="text-xs text-muted-foreground mr-1">Filtres actifs :</span>
          {renderActiveFilters()}
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-6 text-xs text-muted-foreground hover:text-destructive gap-1"
          >
            <RotateCcw className="h-3 w-3" />
            Tout effacer
          </Button>
        </div>
      )}
    </div>
  );
};