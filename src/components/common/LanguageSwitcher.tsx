import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown, Check, Languages, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
  variant?: 'default' | 'minimal' | 'icon' | 'glass' | 'dropdown';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
  align?: 'left' | 'right' | 'center';
  /** Direction d'ouverture du dropdown */
  direction?: 'down' | 'up';
  /** Utiliser des vrais drapeaux en SVG au lieu des emojis */
  useRealFlags?: boolean;
  /** Taille des drapeaux en pixels */
  flagSize?: number;
}

const languages = [
  { code: 'fr', label: 'Français', flag: '🇫🇷', native: 'Français', countryCode: 'fr' },
  { code: 'en', label: 'English', flag: '🇬🇧', native: 'English', countryCode: 'gb' },
];

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = '',
  variant = 'default',
  size = 'md',
  showLabel = true,
  animated = true,
  align = 'right',
  direction = 'down',
  useRealFlags = true,
  flagSize = 24,
}) => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = i18n.language;
  const currentLang = languages.find(l => l.code === currentLanguage) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem('i18nextLng', code);
    setIsOpen(false);
  };

  // ============================================
  // COMPOSANT DRAPEAU
  // ============================================
  const FlagIcon: React.FC<{ countryCode: string; size?: number }> = ({ 
    countryCode, 
    size = 24 
  }) => {
    if (useRealFlags) {
      const flagUrl = `https://flagcdn.com/${countryCode}.svg`;
      return (
        <span 
          className="inline-flex items-center justify-center rounded-full overflow-hidden flex-shrink-0"
          style={{
            width: size,
            height: size,
            backgroundImage: `url(${flagUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}
        />
      );
    }
    
    // Fallback emoji
    const flagEmoji = languages.find(l => l.countryCode === countryCode)?.flag || '🌐';
    return <span className="text-lg">{flagEmoji}</span>;
  };

  // ============================================
  // TAILLES
  // ============================================
  const sizeMap = {
    sm: {
      button: 'h-8 px-2.5 text-xs',
      icon: 'h-3.5 w-3.5',
      dropdown: 'text-xs py-1.5 px-3 min-w-[160px]',
      flagSize: 20,
    },
    md: {
      button: 'h-10 px-4 text-sm',
      icon: 'h-4 w-4',
      dropdown: 'text-sm py-2 px-4 min-w-[180px]',
      flagSize: 24,
    },
    lg: {
      button: 'h-12 px-5 text-base',
      icon: 'h-5 w-5',
      dropdown: 'text-base py-2.5 px-5 min-w-[200px]',
      flagSize: 28,
    },
  };

  const s = sizeMap[size] || sizeMap.md;
  const finalFlagSize = flagSize || s.flagSize || 24;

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
  // VARIANTS
  // ============================================
  const renderButton = () => {
    const baseClass = cn(
      "relative flex items-center gap-2 rounded-xl font-medium transition-all duration-300",
      "hover:scale-[1.02] active:scale-[0.98]",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      s.button,
      animated && "hover:shadow-lg hover:shadow-primary-500/10",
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
            "backdrop-blur-xl bg-white/10 dark:bg-gray-900/30",
            "border border-white/20 dark:border-white/10",
            "text-gray-700 dark:text-gray-200",
            isOpen && "bg-white/20 dark:bg-gray-900/50 border-primary-500/30"
          )}
        >
          <FlagIcon 
            countryCode={currentLang.countryCode} 
            size={finalFlagSize} 
          />
          {showLabel && <span className="font-medium">{currentLang.label}</span>}
          <ChevronDown className={cn(
            s.icon, 
            "transition-transform duration-300",
            isOpen && (direction === 'up' ? '-rotate-180' : 'rotate-180')
          )} />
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
          {useRealFlags ? (
            <FlagIcon countryCode={currentLang.countryCode} size={finalFlagSize} />
          ) : (
            <Globe className={cn(
              s.icon, 
              "text-gray-600 dark:text-gray-400 transition-colors",
              isHovered && "text-primary-500 dark:text-primary-400"
            )} />
          )}
          <span className="absolute -bottom-0.5 -right-0.5 text-[8px] font-bold text-primary-500 dark:text-primary-400 bg-white dark:bg-gray-900 rounded-full px-0.5">
            {currentLanguage.toUpperCase()}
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
          {useRealFlags ? (
            <FlagIcon countryCode={currentLang.countryCode} size={finalFlagSize} />
          ) : (
            <Globe className={cn(s.icon, "flex-shrink-0")} />
          )}
          <span className="font-medium">{currentLanguage.toUpperCase()}</span>
          <ChevronDown className={cn(
            s.icon, 
            "transition-transform duration-300",
            isOpen && (direction === 'up' ? '-rotate-180' : 'rotate-180')
          )} />
        </button>
      );
    }

    // default variant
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
        <FlagIcon 
          countryCode={currentLang.countryCode} 
          size={finalFlagSize} 
        />
        {showLabel && <span className="font-medium">{currentLang.label}</span>}
        <ChevronDown className={cn(
          s.icon, 
          "text-gray-400 dark:text-gray-500 transition-transform duration-300",
          isOpen && (direction === 'up' ? '-rotate-180' : 'rotate-180')
        )} />
      </button>
    );
  };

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
              <Languages className="h-4 w-4 text-gray-400" />
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {t('language.title') || 'Changer de langue'}
              </span>
            </div>
          </div>

          {/* Liste des langues */}
          <div className="py-1.5">
            {languages.map((lang) => {
              const isActive = currentLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={cn(
                    "flex items-center gap-3 w-full transition-all duration-200",
                    "hover:bg-gray-50 dark:hover:bg-gray-800/50",
                    "active:scale-[0.98]",
                    s.dropdown,
                    isActive && "bg-primary-50 dark:bg-primary-900/20"
                  )}
                >
                  <FlagIcon 
                    countryCode={lang.countryCode} 
                    size={finalFlagSize} 
                  />
                  <div className="flex-1 text-left">
                    <div className={cn(
                      "font-medium",
                      isActive ? "text-primary-600 dark:text-primary-400" : "text-gray-700 dark:text-gray-300"
                    )}>
                      {lang.label}
                    </div>
                    <div className="text-xs text-gray-400 dark:text-gray-500">
                      {t(`language.native_${lang.code}`) || lang.native}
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
                {t('language.current') || 'Langue actuelle'} : {currentLang.label}
              </span>
              <span className="flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {currentLanguage.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;