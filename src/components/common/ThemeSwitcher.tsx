// src/components/common/ThemeSwitcher.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon, Sparkles, Check, Palette, Monitor } from 'lucide-react';
import { useTheme } from 'next-themes'; // ✅ Utilise next-themes
import { cn } from '@/lib/utils';

interface ThemeSwitcherProps {
  className?: string;
  variant?: 'default' | 'icon' | 'glass' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
  align?: 'left' | 'right' | 'center';
  /** Direction d'ouverture du dropdown */
  direction?: 'up' | 'down';
}

const themes = [
  { 
    value: 'light', 
    labelKey: 'theme.light',
    icon: Sun, 
    descriptionKey: 'theme.description.light',
    emoji: '☀️',
  },
  { 
    value: 'dark', 
    labelKey: 'theme.dark',
    icon: Moon, 
    descriptionKey: 'theme.description.dark',
    emoji: '🌙',
  },
  { 
    value: 'system', 
    labelKey: 'theme.system',
    icon: Monitor, 
    descriptionKey: 'theme.description.system',
    emoji: '💻',
  },
];

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  className = '',
  variant = 'default',
  size = 'md',
  showLabel = true,
  animated = true,
  align = 'right',
  direction = 'down',
}) => {
  const { t } = useTranslation();
  // ✅ Utilisation de next-themes
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ✅ Éviter l'erreur d'hydratation
  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = themes.find(t => t.value === theme) || themes[0];
  const CurrentIcon = currentTheme.icon;
  const isDark = resolvedTheme === 'dark';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ============================================
  // TAILLES
  // ============================================
  const sizeMap = {
    sm: {
      button: 'h-8 px-2.5 text-xs',
      icon: 'h-3.5 w-3.5',
      dropdown: 'text-xs py-1.5 px-3 min-w-[160px]',
      preview: 'w-7 h-7',
    },
    md: {
      button: 'h-10 px-4 text-sm',
      icon: 'h-4 w-4',
      dropdown: 'text-sm py-2 px-4 min-w-[180px]',
      preview: 'w-9 h-9',
    },
    lg: {
      button: 'h-12 px-5 text-base',
      icon: 'h-5 w-5',
      dropdown: 'text-base py-2.5 px-5 min-w-[200px]',
      preview: 'w-11 h-11',
    },
  };

  const s = sizeMap[size] || sizeMap.md;

  // ============================================
  // ALIGNEMENT
  // ============================================
  const alignClass = {
    left: 'left-0',
    right: 'right-0',
    center: 'left-1/2 -translate-x-1/2',
  };

  // ============================================
  // DIRECTION
  // ============================================
  const directionClass = direction === 'up' 
    ? 'bottom-full top-auto mb-2' 
    : 'top-full mt-2';

  // ============================================
  // RENDU DU BOUTON
  // ============================================
  const renderButton = () => {
    const baseClass = cn(
      "relative flex items-center gap-2 rounded-xl font-medium transition-all duration-300",
      "hover:scale-[1.02] active:scale-[0.98]",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      s.button,
      animated && "hover:shadow-lg",
      className
    );

    if (variant === 'glass') {
      return (
        <button
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={cn(
            baseClass,
            "backdrop-blur-xl",
            isDark ? "bg-gray-800/30 border border-white/10" : "bg-white/10 border border-white/20",
            "text-gray-700 dark:text-gray-200",
            isOpen && "bg-white/20 dark:bg-gray-800/50 border-primary-500/30"
          )}
        >
          <div className={cn("rounded-lg p-1 transition-colors", isDark ? "bg-indigo-500/20" : "bg-amber-400/20")}>
            <CurrentIcon className={cn(s.icon, isDark ? "text-indigo-400" : "text-amber-500")} />
          </div>
          {showLabel && <span className="font-medium">{t(currentTheme.labelKey)}</span>}
          {isHovered && <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-primary-400 animate-pulse" />}
        </button>
      );
    }

    if (variant === 'icon') {
      return (
        <button
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={cn(
            "relative flex items-center justify-center rounded-full transition-all duration-300",
            "hover:bg-primary-50 dark:hover:bg-primary-900/20",
            "hover:scale-110 active:scale-95",
            "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
            s.button,
            className
          )}
        >
          <CurrentIcon className={cn(
            s.icon, 
            "transition-colors",
            isDark ? "text-indigo-400" : "text-amber-500"
          )} />
          <span className="absolute -bottom-0.5 -right-0.5 text-[6px]">
            {theme === 'system' ? '💻' : theme === 'dark' ? '🌙' : '☀️'}
          </span>
        </button>
      );
    }

    if (variant === 'minimal') {
      return (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            baseClass,
            "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800",
            "text-gray-600 dark:text-gray-300",
            "border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
          )}
        >
          <CurrentIcon className={cn(s.icon, "flex-shrink-0")} />
          <span className="font-medium">{t(currentTheme.labelKey)}</span>
        </button>
      );
    }

    return (
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          baseClass,
          "bg-white dark:bg-gray-900/50",
          "border border-gray-200 dark:border-gray-700",
          "text-gray-700 dark:text-gray-200",
          "hover:border-primary-300 dark:hover:border-primary-600",
          "shadow-sm hover:shadow-md",
          isOpen && "border-primary-500 dark:border-primary-400 shadow-lg shadow-primary-500/10"
        )}
      >
        <div className={cn("rounded-lg p-1 transition-colors", isDark ? "bg-indigo-500/20" : "bg-amber-400/20")}>
          <CurrentIcon className={cn(s.icon, isDark ? "text-indigo-400" : "text-amber-500")} />
        </div>
        {showLabel && <span className="font-medium">{t(currentTheme.labelKey)}</span>}
      </button>
    );
  };

  // ✅ Pendant le montage, afficher un placeholder pour éviter l'erreur d'hydratation
  if (!mounted) {
    return (
      <div className={cn("inline-block", className)}>
        <div className={cn(
          "flex items-center gap-2 rounded-xl",
          s.button,
          "bg-gray-100 dark:bg-gray-800"
        )}>
          <div className="w-4 h-4 rounded-full bg-gray-300 dark:bg-gray-600 animate-pulse" />
          {showLabel && <div className="w-16 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative inline-block", className)} ref={dropdownRef}>
      {renderButton()}

      {isOpen && (
        <div className={cn(
          "absolute overflow-hidden rounded-2xl",
          "bg-white dark:bg-gray-900/95 backdrop-blur-xl",
          "border border-gray-200/50 dark:border-gray-700/50",
          "shadow-2xl shadow-black/10 dark:shadow-black/30",
          "z-[9999]",
          alignClass[align],
          directionClass,
          s.dropdown,
          animated && "animate-slideDown"
        )}>
          {/* En-tête traduit */}
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-gray-400" />
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {t('theme.title') || 'Thème'}
              </span>
              <span className="ml-auto text-[10px] text-gray-400 dark:text-gray-500">
                {isDark ? '🌙' : '☀️'}
              </span>
            </div>
          </div>

          {/* Liste des thèmes traduite */}
          <div className="py-1.5">
            {themes.map((themeOption) => {
              const isActive = theme === themeOption.value;
              const Icon = themeOption.icon;
              
              return (
                <button
                  key={themeOption.value}
                  onClick={() => {
                    setTheme(themeOption.value as 'light' | 'dark' | 'system');
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 w-full transition-all duration-200",
                    "hover:bg-gray-50 dark:hover:bg-gray-800/50",
                    "active:scale-[0.98]",
                    s.dropdown,
                    isActive && "bg-primary-50 dark:bg-primary-900/20"
                  )}
                >
                  {/* Aperçu */}
                  <div className={cn(
                    "relative rounded-xl overflow-hidden flex-shrink-0 border-2 transition-colors",
                    s.preview,
                    isActive ? "border-primary-500" : "border-transparent"
                  )}>
                    <div className={cn(
                      "w-full h-full rounded-xl flex items-center justify-center",
                      themeOption.value === 'light' && "bg-white",
                      themeOption.value === 'dark' && "bg-gray-900",
                      themeOption.value === 'system' && "bg-gradient-to-br from-white via-gray-300 to-gray-900"
                    )}>
                      <Icon className={cn(
                        "h-3.5 w-3.5",
                        themeOption.value === 'light' ? "text-amber-500" : 
                        themeOption.value === 'dark' ? "text-indigo-400" : 
                        "text-gray-500"
                      )} />
                    </div>
                  </div>

                  {/* Infos traduites */}
                  <div className="flex-1 text-left">
                    <div className={cn(
                      "font-medium",
                      isActive ? "text-primary-600 dark:text-primary-400" : "text-gray-700 dark:text-gray-300"
                    )}>
                      {t(themeOption.labelKey)}
                    </div>
                    <div className="text-xs text-gray-400 dark:text-gray-500">
                      {t(themeOption.descriptionKey)}
                    </div>
                  </div>

                  {isActive && (
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-primary-500 flex-shrink-0" />
                      <span className="text-[10px] font-medium text-primary-500 hidden sm:inline">
                        {t('language.active') || 'Actif'}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Pied traduit */}
          <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-500">
              <span>
                {t('theme.current') || 'Thème actuel'} : {t(currentTheme.labelKey)}
              </span>
              <span className="flex items-center gap-1">
                <span className={cn(
                  "inline-block w-1.5 h-1.5 rounded-full",
                  isDark ? "bg-indigo-400" : "bg-amber-400"
                )} />
                {isDark ? (t('theme.dark') || 'Sombre') : (t('theme.light') || 'Clair')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;