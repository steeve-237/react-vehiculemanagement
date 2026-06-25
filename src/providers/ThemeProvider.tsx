// // src/providers/ThemeProvider.tsx
// import React, { createContext, useContext, useEffect, useState } from 'react';
// import { useTheme as useNextTheme } from 'next-themes';

// type Theme = 'light' | 'dark' | 'system';

// interface ThemeContextType {
//   theme: Theme;
//   setTheme: (theme: Theme) => void;
//   resolvedTheme: 'light' | 'dark';
//   toggleTheme: () => void;
// }

// const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// };

// interface ThemeProviderProps {
//   children: React.ReactNode;
// }

// export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
//   const { theme, setTheme, resolvedTheme, systemTheme } = useNextTheme();
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   // Pendant le montage, on retourne les enfants sans le contexte
//   if (!mounted) {
//     return <>{children}</>;
//   }

//   const toggleTheme = () => {
//     if (theme === 'light') setTheme('dark');
//     else if (theme === 'dark') setTheme('system');
//     else setTheme('light');
//   };

//   const value = {
//     theme: (theme || 'system') as Theme,
//     setTheme,
//     resolvedTheme: (resolvedTheme || systemTheme || 'light') as 'light' | 'dark',
//     toggleTheme,
//   };

//   return (
//     <ThemeContext.Provider value={value}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export default ThemeProvider;

// src/providers/ThemeProvider.tsx
// ✅ Export simplifié qui utilise next-themes
export { ThemeProvider, useTheme } from 'next-themes';