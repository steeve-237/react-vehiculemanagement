import { useState, useEffect } from 'react';

/**
 * Hook pour détecter les media queries
 * @param query - La media query à écouter (ex: '(max-width: 640px)')
 * @returns boolean - true si la media query correspond
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    
    // Mise à jour initiale
    setMatches(media.matches);

    // Listener pour les changements
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}

export default useMediaQuery;