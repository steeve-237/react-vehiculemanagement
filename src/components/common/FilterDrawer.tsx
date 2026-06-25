import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  X, 
  Filter, 
  SlidersHorizontal,
  RotateCcw,
  CheckCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'checkbox' | 'range' | 'search' | 'status';
  options?: { value: string | number; label: string; icon?: React.ReactNode }[];
  placeholder?: string;
  icon?: React.ReactNode;
}

interface FilterDrawerProps {
  filters: Record<string, any>;
  onFilterChange: (filters: Record<string, any>) => void;
  onReset: () => void;
  onApply: () => void;
  configs: FilterConfig[];
  activeCount?: number;
  title?: string;
  description?: string;
  triggerLabel?: string;
  isLoading?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  filters,
  onFilterChange,
  onReset,
  onApply,
  configs,
  activeCount = 0,
  title = 'Filtres avancés',
  description = 'Affinez votre recherche',
  triggerLabel = 'Filtres',
  isLoading = false,
  className,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<Record<string, any>>({});

  // ✅ Synchronisation : quand les filtres parents changent, on met à jour les filtres locaux
  useEffect(() => {
    if (!isOpen) {
      setLocalFilters({ ...filters });
    }
  }, [filters, isOpen]);

  // ✅ Quand le drawer s'ouvre, on copie les filtres parents
  useEffect(() => {
    if (isOpen) {
      setLocalFilters({ ...filters });
    }
  }, [isOpen, filters]);

  const handleLocalChange = (key: string, value: any) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    // ✅ Appliquer tous les filtres locaux
    const appliedFilters: Record<string, any> = {};
    
    configs.forEach((config) => {
      const value = localFilters[config.key];
      if (value !== undefined && value !== null && value !== '' && value !== 'all') {
        if (config.type === 'range') {
          if (value.min !== undefined || value.max !== undefined) {
            appliedFilters[config.key] = value;
          }
        } else {
          appliedFilters[config.key] = value;
        }
      }
    });
    
    // ✅ Conserver la recherche
    if (filters.search) {
      appliedFilters.search = filters.search;
    }
    
    onFilterChange(appliedFilters);
    onApply();
    setIsOpen(false);
  };

  const handleReset = () => {
    const resetValues: Record<string, any> = {};
    configs.forEach((config) => {
      resetValues[config.key] = undefined;
    });
    setLocalFilters(resetValues);
    onReset();
    setIsOpen(false);
  };

  // ✅ Gestion de la recherche depuis le drawer
  const handleSearchChange = (value: string) => {
    const newFilters = { ...filters, search: value };
    onFilterChange(newFilters);
    // ✅ Mettre à jour les filtres locaux si le drawer est fermé
    if (!isOpen) {
      setLocalFilters(newFilters);
    }
  };

  // ✅ Nettoyer la recherche
  const handleClearSearch = () => {
    const newFilters = { ...filters, search: '' };
    onFilterChange(newFilters);
    if (!isOpen) {
      setLocalFilters(newFilters);
    }
  };

  const renderFilterInput = (config: FilterConfig) => {
    const value = localFilters[config.key];

    switch (config.type) {
      case 'select':
        return (
          <Select
            value={value?.toString() || 'all'}
            onValueChange={(val) => handleLocalChange(config.key, val === 'all' ? undefined : val)}
          >
            <SelectTrigger className="bg-muted/20 border-0 focus:ring-2 focus:ring-primary/30">
              <SelectValue placeholder={config.placeholder || 'Tous'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              {config.options?.map((option) => (
                <SelectItem key={option.value} value={option.value.toString()}>
                  <span className="flex items-center gap-2">
                    {option.icon}
                    {option.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'checkbox':
        return (
          <label className="flex items-center gap-3 p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer border border-transparent hover:border-primary/20">
            <input
              type="checkbox"
              checked={value || false}
              onChange={(e) => handleLocalChange(config.key, e.target.checked)}
              className="h-4 w-4 rounded border-muted-foreground text-primary focus:ring-primary focus:ring-offset-0"
            />
            <span className="text-sm">{config.label}</span>
          </label>
        );

      case 'range':
        return (
          <div className="flex gap-3">
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Min</Label>
              <Input
                type="number"
                placeholder="0"
                value={value?.min || ''}
                onChange={(e) => handleLocalChange(config.key, { ...value, min: e.target.value ? Number(e.target.value) : undefined })}
                className="bg-muted/20 border-0 focus:ring-2 focus:ring-primary/30 mt-1"
              />
            </div>
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Max</Label>
              <Input
                type="number"
                placeholder="∞"
                value={value?.max || ''}
                onChange={(e) => handleLocalChange(config.key, { ...value, max: e.target.value ? Number(e.target.value) : undefined })}
                className="bg-muted/20 border-0 focus:ring-2 focus:ring-primary/30 mt-1"
              />
            </div>
          </div>
        );

      case 'status':
        return (
          <div className="flex flex-wrap gap-2">
            {config.options?.map((option) => (
              <button
                key={option.value}
                onClick={() => handleLocalChange(config.key, option.value === 'all' ? undefined : option.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                  value === option.value || (option.value === 'all' && !value)
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                {option.icon}
                {option.label}
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Barre de recherche */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 group">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-primary-500/0 rounded-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors duration-300" />
          <Input
            placeholder="Rechercher..."
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            className={cn(
              "pl-10 h-11 bg-muted/30 border-0 focus-visible:ring-2 focus-visible:ring-primary/50 transition-all duration-300",
              "hover:bg-muted/50",
              filters.search && "ring-2 ring-primary/30"
            )}
            disabled={isLoading}
          />
          <AnimatePresence>
            {filters.search && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition-colors"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-2 flex-wrap">
          {children}
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="outline" 
                className={cn(
                  "h-11 gap-2 relative transition-all duration-300 hover:shadow-md",
                  activeCount > 0 && "border-primary/50 bg-primary/5 hover:bg-primary/10"
                )}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">{triggerLabel}</span>
                {activeCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1"
                  >
                    <Badge variant="default" className="h-5 px-1.5 text-xs bg-primary">
                      {activeCount}
                    </Badge>
                  </motion.div>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-lg overflow-y-auto p-0">
              {/* En-tête */}
              <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b p-4">
                <div className="flex items-center justify-between">
                  <SheetHeader className="space-y-0">
                    <SheetTitle className="flex items-center gap-2 text-xl">
                      <Filter className="h-5 w-5 text-primary" />
                      {title}
                    </SheetTitle>
                    <SheetDescription>{description}</SheetDescription>
                  </SheetHeader>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleReset}
                      className="gap-1.5 text-muted-foreground hover:text-foreground"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Réinitialiser
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="h-8 w-8 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Corps */}
              <div className="p-4 space-y-6">
                {configs.map((config, index) => (
                  <div key={config.key}>
                    {index > 0 && <Separator className="my-4" />}
                    <div className="space-y-3">
                      <Label className="text-sm font-medium flex items-center gap-2">
                        {config.icon}
                        {config.label}
                      </Label>
                      {renderFilterInput(config)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pied */}
              <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t p-4">
                <div className="flex gap-3">
                  <Button 
                    onClick={handleReset} 
                    variant="outline" 
                    className="flex-1 gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Réinitialiser
                  </Button>
                  <Button 
                    onClick={handleApply} 
                    className="flex-1 gap-2 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <CheckCircle className="h-4 w-4" />
                    Appliquer
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Badges actifs */}
      <AnimatePresence>
        {activeCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-muted/20 border border-muted/30"
          >
            <span className="text-xs font-medium text-muted-foreground mr-1">
              Filtres actifs :
            </span>
            {Object.entries(filters).map(([key, value]) => {
              if (!value || value === 'all') return null;
              if (key === 'search') return null;
              
              const config = configs.find((c) => c.key === key);
              if (!config) return null;
              
              let displayValue = value;
              if (config.type === 'select' && config.options) {
                const option = config.options.find((o) => o.value.toString() === value.toString());
                if (option) displayValue = option.label;
              } else if (config.type === 'range') {
                const range = value as { min?: number; max?: number };
                if (range.min !== undefined && range.max !== undefined) {
                  displayValue = `${range.min} - ${range.max}`;
                } else if (range.min !== undefined) {
                  displayValue = `≥ ${range.min}`;
                } else if (range.max !== undefined) {
                  displayValue = `≤ ${range.max}`;
                }
              } else if (config.type === 'checkbox') {
                displayValue = 'Activé';
              }
              
              return (
                <Badge key={key} variant="secondary" className="gap-1.5 px-3 py-1 text-xs">
                  {config.icon}
                  {displayValue}
                  <button 
                    onClick={() => {
                      const newFilters = { ...filters };
                      delete newFilters[key];
                      onFilterChange(newFilters);
                    }}
                    className="ml-1 hover:text-destructive transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              );
            })}
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-6 px-2 text-xs text-muted-foreground hover:text-destructive transition-colors"
            >
              Tout effacer
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};