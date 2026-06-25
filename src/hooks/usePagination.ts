import { useState, useCallback, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

interface UsePaginationOptions {
  /** Nombre d'éléments par page */
  pageSize?: number;
  /** Clé pour les paramètres d'URL (pour persistance) */
  urlParamKey?: string;
  /** Page initiale (1-indexée) */
  initialPage?: number;
  /** Nombre total d'éléments (pour calcul automatique des pages) */
  totalItems?: number;
}

interface UsePaginationReturn {
  /** Page actuelle (1-indexée) */
  currentPage: number;
  /** Nombre d'éléments par page */
  pageSize: number;
  /** Décalage pour l'API (0-indexé) */
  offset: number;
  /** Nombre total de pages */
  totalPages: number;
  /** Nombre total d'éléments */
  totalItems: number;
  /** Aller à une page spécifique */
  goToPage: (page: number) => void;
  /** Page suivante */
  nextPage: () => void;
  /** Page précédente */
  previousPage: () => void;
  /** Première page */
  firstPage: () => void;
  /** Dernière page */
  lastPage: () => void;
  /** Changer le nombre d'éléments par page */
  setPageSize: (size: number) => void;
  /** Réinitialiser à la page 1 */
  reset: () => void;
  /** Mettre à jour le nombre total d'éléments */
  setTotalItems: (total: number) => void;
}

/**
 * Hook de pagination réutilisable avec persistance dans l'URL
 */
export const usePagination = ({
  pageSize: initialPageSize = 12,
  urlParamKey = 'page',
  initialPage = 1,
  totalItems: initialTotalItems = 0,
}: UsePaginationOptions = {}): UsePaginationReturn => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(() => {
    const pageParam = searchParams.get(urlParamKey);
    if (pageParam) {
      const parsed = parseInt(pageParam, 10);
      return !isNaN(parsed) && parsed > 0 ? parsed : initialPage;
    }
    return initialPage;
  });
  const [pageSize, setPageSizeState] = useState(initialPageSize);
  const [totalItems, setTotalItemsState] = useState(initialTotalItems);

  // ✅ Mettre à jour l'URL quand la page change
  useEffect(() => {
    const newParams = new URLSearchParams(searchParams);
    if (currentPage > 1) {
      newParams.set(urlParamKey, String(currentPage));
    } else {
      newParams.delete(urlParamKey);
    }
    setSearchParams(newParams, { replace: true });
  }, [currentPage, urlParamKey, searchParams, setSearchParams]);

  // ✅ Calcul du nombre total de pages
  const totalPages = useMemo(() => {
    if (totalItems === 0) return 1;
    return Math.ceil(totalItems / pageSize);
  }, [totalItems, pageSize]);

  // ✅ Décalage pour l'API (0-indexé)
  const offset = useMemo(() => {
    return (currentPage - 1) * pageSize;
  }, [currentPage, pageSize]);

  // ✅ Navigation
  const goToPage = useCallback((page: number) => {
    const targetPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(targetPage);
  }, [totalPages]);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  }, [currentPage, totalPages]);

  const previousPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  }, [currentPage]);

  const firstPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const lastPage = useCallback(() => {
    setCurrentPage(totalPages);
  }, [totalPages]);

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size);
    setCurrentPage(1); // Reset à la page 1 quand on change la taille
  }, []);

  const reset = useCallback(() => {
    setCurrentPage(1);
    setPageSizeState(initialPageSize);
    setTotalItemsState(0);
  }, [initialPageSize]);

  const setTotalItems = useCallback((total: number) => {
    setTotalItemsState(total);
  }, []);

  // ✅ Synchroniser la page si elle dépasse le nombre total de pages
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return {
    currentPage,
    pageSize,
    offset,
    totalPages,
    totalItems,
    goToPage,
    nextPage,
    previousPage,
    firstPage,
    lastPage,
    setPageSize,
    reset,
    setTotalItems,
  };
};

export default usePagination;