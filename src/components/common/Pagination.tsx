import React, { useMemo, useCallback, useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight,
  MoreHorizontal,
  Loader2,
  ArrowRight,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  /** Page actuelle (1-indexée) */
  currentPage: number;
  /** Nombre total de pages */
  totalPages: number;
  /** Nombre total d'éléments (optionnel) */
  totalItems?: number;
  /** Nombre d'éléments par page (optionnel) */
  pageSize?: number;
  /** Nombre de pages voisines à afficher autour de la page courante */
  siblingCount?: number;
  /** Afficher les boutons Première/Dernière page */
  showFirstLast?: boolean;
  /** Afficher le nombre total d'éléments */
  showTotal?: boolean;
  /** Afficher le sélecteur de taille de page */
  showPageSizeSelector?: boolean;
  /** Options pour le sélecteur de taille de page */
  pageSizeOptions?: number[];
  /** Afficher le navigateur de page directe */
  showDirectNavigation?: boolean;
  /** Classe CSS supplémentaire */
  className?: string;
  /** Callback lors du changement de page */
  onPageChange: (page: number) => void;
  /** Callback lors du changement de taille de page */
  onPageSizeChange?: (size: number) => void;
  /** État de chargement */
  isLoading?: boolean;
  /** Variante de style */
  variant?: 'default' | 'minimal' | 'compact';
  /** Taille du composant */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Composant de pagination ultra-optimisé avec animations et styles avancés
 */
export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems = 0,
  pageSize = 12,
  siblingCount = 1,
  showFirstLast = true,
  showTotal = true,
  showPageSizeSelector = true,
  pageSizeOptions = [8, 12, 24, 48, 96],
  showDirectNavigation = true,
  className = '',
  onPageChange,
  onPageSizeChange,
  isLoading = false,
  variant = 'default',
  size = 'md',
}) => {
  const { t } = useTranslation();
  const [directPage, setDirectPage] = useState<string>('');
  const [showDirectInput, setShowDirectInput] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus sur l'input quand il apparaît
  useEffect(() => {
    if (showDirectInput && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [showDirectInput]);

  // ============================================
  // TAILLES
  // ============================================
  const sizeMap = {
    sm: {
      button: 'min-w-[28px] h-[28px] px-1.5 text-xs',
      icon: 'w-3.5 h-3.5',
      text: 'text-xs',
      gap: 'gap-1',
      select: 'h-7 text-xs',
      input: 'h-7 w-12 text-xs',
    },
    md: {
      button: 'min-w-[36px] h-[36px] px-2 text-sm',
      icon: 'w-4 h-4',
      text: 'text-sm',
      gap: 'gap-1.5',
      select: 'h-8 text-sm',
      input: 'h-8 w-14 text-sm',
    },
    lg: {
      button: 'min-w-[44px] h-[44px] px-3 text-base',
      icon: 'w-5 h-5',
      text: 'text-base',
      gap: 'gap-2',
      select: 'h-9 text-base',
      input: 'h-9 w-16 text-base',
    },
  };

  const s = sizeMap[size] || sizeMap.md;

  // ============================================
  // VARIANTS
  // ============================================
  const variantClasses = {
    default: {
      container: 'bg-white dark:bg-gray-900/50 shadow-lg rounded-xl p-3',
      button: 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white',
      active: 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25 hover:from-primary-700 hover:to-primary-600',
      disabled: 'text-gray-400 dark:text-gray-600 cursor-not-allowed',
      input: 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:border-primary-500',
    },
    minimal: {
      container: '',
      button: 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white',
      active: 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 font-semibold',
      disabled: 'text-gray-300 dark:text-gray-700 cursor-not-allowed',
      input: 'bg-transparent border-gray-300 dark:border-gray-600 focus:border-primary-500',
    },
    compact: {
      container: 'bg-muted/30 rounded-lg p-1',
      button: 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white',
      active: 'bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-sm',
      disabled: 'text-gray-300 dark:text-gray-700 cursor-not-allowed',
      input: 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:border-primary-500',
    },
  };

  const v = variantClasses[variant] || variantClasses.default;

  // ============================================
  // GÉNÉRATION DES PAGES
  // ============================================
  const paginationRange = useMemo(() => {
    const totalPageNumbers = siblingCount * 2 + 5;
    const firstPageIndex = 1;
    const lastPageIndex = totalPages;

    if (totalPages <= totalPageNumbers) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, firstPageIndex);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, lastPageIndex);

    const shouldShowLeftDots = leftSiblingIndex > firstPageIndex + 1;
    const shouldShowRightDots = rightSiblingIndex < lastPageIndex - 1;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftRange = Array.from(
        { length: 3 + siblingCount * 2 },
        (_, i) => i + 1
      );
      return [...leftRange, 'dots', lastPageIndex];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightRange = Array.from(
        { length: 3 + siblingCount * 2 },
        (_, i) => lastPageIndex - (3 + siblingCount * 2) + i + 1
      );
      return [firstPageIndex, 'dots', ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      );
      return [firstPageIndex, 'dots', ...middleRange, 'dots', lastPageIndex];
    }

    return [];
  }, [currentPage, totalPages, siblingCount]);

  // ============================================
  // GESTIONNAIRES
  // ============================================
  const handlePageChange = useCallback((page: number) => {
    if (isLoading) return;
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  }, [isLoading, totalPages, currentPage, onPageChange]);

  const handlePageSizeChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    if (isLoading) return;
    const newSize = parseInt(e.target.value, 10);
    if (onPageSizeChange) {
      onPageSizeChange(newSize);
    }
  }, [isLoading, onPageSizeChange]);

  // ============================================
  // NAVIGATION DIRECTE
  // ============================================
  const handleDirectPageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const page = parseInt(directPage, 10);
    if (!isNaN(page) && page >= 1 && page <= totalPages) {
      onPageChange(page);
      setDirectPage('');
      setShowDirectInput(false);
    }
  };

  const handleDirectPageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d+$/.test(value)) {
      setDirectPage(value);
    }
  };

  // ============================================
  // TEXTE D'AFFICHAGE
  // ============================================
  const rangeText = useMemo(() => {
    if (!showTotal || totalItems === 0 || pageSize === 0) return null;
    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalItems);
    return `${start} ${t('pagination.to') || 'à'} ${end} ${t('pagination.of') || 'sur'} ${totalItems}`;
  }, [showTotal, totalItems, pageSize, currentPage, t]);

  // ============================================
  // CLASSE DE BOUTON
  // ============================================
  const getButtonClass = useCallback((isActive: boolean, isDisabled: boolean) => {
    return cn(
      s.button,
      "rounded-lg font-medium transition-all duration-200",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      isActive ? v.active : v.button,
      isDisabled && v.disabled,
      !isDisabled && !isActive && "hover:scale-105",
      isActive && "scale-105",
      "transform-gpu"
    );
  }, [s.button, v.active, v.button, v.disabled]);

  // Si rien à afficher
  if (totalPages <= 1 && !showPageSizeSelector && !showDirectNavigation) {
    return null;
  }

  return (
    <div className={cn(
      "flex flex-col items-center gap-3",
      v.container,
      className
    )}>
      {/* Navigation */}
      <div className={cn(
        "flex flex-wrap items-center justify-center",
        s.gap
      )}>
        {/* Première page */}
        {showFirstLast && (
          <button
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1 || isLoading}
            className={getButtonClass(false, currentPage === 1 || isLoading)}
            aria-label={t('pagination.first') || 'Première page'}
          >
            <ChevronsLeft className={s.icon} />
          </button>
        )}

        {/* Précédent */}
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1 || isLoading}
          className={getButtonClass(false, currentPage === 1 || isLoading)}
          aria-label={t('pagination.previous') || 'Page précédente'}
        >
          <ChevronLeft className={s.icon} />
        </button>

        {/* Pages */}
        {paginationRange.map((item, index) => {
          if (item === 'dots') {
            return (
              <span
                key={`dots-${index}`}
                className={cn(
                  "flex items-center justify-center text-muted-foreground",
                  s.button
                )}
              >
                <MoreHorizontal className={s.icon} />
              </span>
            );
          }

          const page = item as number;
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              disabled={isLoading}
              className={getButtonClass(isActive, false)}
              aria-label={`${t('pagination.page') || 'Page'} ${page}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </button>
          );
        })}

        {/* Suivant */}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages || isLoading}
          className={getButtonClass(false, currentPage === totalPages || isLoading)}
          aria-label={t('pagination.next') || 'Page suivante'}
        >
          <ChevronRight className={s.icon} />
        </button>

        {/* Dernière page */}
        {showFirstLast && (
          <button
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages || isLoading}
            className={getButtonClass(false, currentPage === totalPages || isLoading)}
            aria-label={t('pagination.last') || 'Dernière page'}
          >
            <ChevronsRight className={s.icon} />
          </button>
        )}
      </div>

      {/* Informations et contrôles */}
      <div className={cn(
        "flex flex-wrap items-center justify-center gap-4",
        s.text,
        "text-muted-foreground"
      )}>
        {/* Affichage du total */}
        {showTotal && totalItems > 0 && (
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
            {t('pagination.showing') || 'Affichage de'} {rangeText} {t('pagination.items') || 'éléments'}
          </span>
        )}

        {/* Sélecteur de taille */}
        {showPageSizeSelector && onPageSizeChange && (
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground/70">
              {t('pagination.rows_per_page') || 'Lignes :'}
            </span>
            <select
              value={pageSize}
              onChange={handlePageSizeChange}
              disabled={isLoading}
              className={cn(
                "rounded-lg border-0 bg-muted/50 px-2.5",
                "focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "transition-all duration-200",
                s.select
              )}
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* ✅ NAVIGATION DIRECTE VERS UNE PAGE */}
        {showDirectNavigation && totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            {!showDirectInput ? (
              <button
                onClick={() => setShowDirectInput(true)}
                className={cn(
                  "px-2 py-0.5 rounded-md text-xs font-medium transition-all duration-200",
                  "text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20",
                  "hover:scale-105 active:scale-95"
                )}
                aria-label={t('pagination.go_to_page') || 'Aller à une page'}
              >
                {t('pagination.go_to_page') || 'Aller à...'}
              </button>
            ) : (
              <form 
                onSubmit={handleDirectPageSubmit}
                className="flex items-center gap-1"
              >
                <span className="text-xs text-muted-foreground">
                  {t('pagination.page') || 'Page'}
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={directPage}
                  onChange={handleDirectPageChange}
                  placeholder={String(currentPage)}
                  className={cn(
                    "rounded-md border px-1.5 text-center font-medium",
                    "focus:outline-none focus:ring-2 focus:ring-primary-500",
                    "transition-all duration-200",
                    s.input,
                    v.input
                  )}
                  aria-label={t('pagination.go_to_page') || 'Aller à la page'}
                  onBlur={() => {
                    if (!directPage) {
                      setShowDirectInput(false);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setShowDirectInput(false);
                      setDirectPage('');
                    }
                  }}
                />
                <span className="text-xs text-muted-foreground">
                  {t('pagination.of') || 'sur'} {totalPages}
                </span>
                <button
                  type="submit"
                  disabled={!directPage || parseInt(directPage, 10) === currentPage || isLoading}
                  className={cn(
                    "p-1 rounded-md transition-all duration-200",
                    "text-primary-600 dark:text-primary-400",
                    "hover:bg-primary-50 dark:hover:bg-primary-900/20",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "hover:scale-110 active:scale-95"
                  )}
                  aria-label={t('pagination.go') || 'Aller'}
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDirectInput(false);
                    setDirectPage('');
                  }}
                  className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200"
                  aria-label={t('common.close') || 'Fermer'}
                >
                  <X className="h-3 w-3" />
                </button>
              </form>
            )}
          </div>
        )}

        {/* État de chargement */}
        {isLoading && (
          <span className="flex items-center gap-2 text-primary-500">
            <Loader2 className={cn(s.icon, "animate-spin")} />
            {t('pagination.loading') || 'Chargement...'}
          </span>
        )}
      </div>
    </div>
  );
};

export default Pagination;