// src/layouts/components/Sidebar/SidebarFooter.tsx
import React from 'react';
import { useTheme } from 'next-themes';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Sun, Moon, Laptop } from 'lucide-react';
import styles from './Sidebar.module.css';

interface SidebarFooterProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

// Codes pays pour les drapeaux
const languageFlags: Record<string, string> = {
  fr: 'fr',
  en: 'gb',
};

const languageNames: Record<string, string> = {
  fr: 'Français',
  en: 'English',
};

export const SidebarFooter: React.FC<SidebarFooterProps> = ({ 
  collapsed, 
  onToggleCollapse 
}) => {
  // ✅ Utilisation directe de next-themes
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { i18n } = useTranslation();

  const currentLang = i18n.language;

  const getThemeIcon = () => {
    if (resolvedTheme === 'light') return <Sun size={18} />;
    if (resolvedTheme === 'dark') return <Moon size={18} />;
    return <Laptop size={18} />;
  };

  const getThemeLabel = () => {
    if (theme === 'light') return 'Clair';
    if (theme === 'dark') return 'Sombre';
    return 'Système';
  };

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const toggleLanguage = () => {
    const nextLang = currentLang === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(nextLang);
  };

  const getLanguageLabel = () => {
    return languageNames[currentLang] || 'Français';
  };

  const getLanguageFlag = () => {
    return languageFlags[currentLang] || 'fr';
  };

  const getFlagUrl = () => {
    const code = getLanguageFlag();
    return `https://flagcdn.com/${code}.svg`;
  };

  return (
    <div className={styles.footer}>
      <div className={styles.footerSelectors}>
        {/* Sélecteur de thème */}
        <button
          onClick={toggleTheme}
          className={styles.themeBtn}
          aria-label="Changer le thème"
        >
          {getThemeIcon()}
          {!collapsed && (
            <span className={styles.themeLabel}>{getThemeLabel()}</span>
          )}
        </button>

        {!collapsed && <span className={styles.footerSeparator}>|</span>}

        {/* Sélecteur de langue */}
        <button
          onClick={toggleLanguage}
          className={styles.themeBtn}
          aria-label="Changer la langue"
        >
          <span 
            className={styles.langFlag}
            style={{
              backgroundImage: `url(${getFlagUrl()})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
          {!collapsed && (
            <span className={styles.themeLabel}>{getLanguageLabel()}</span>
          )}
        </button>
      </div>

      <div className={styles.footerRight}>
        {!collapsed && (
          <span className={styles.version}>v1.0.0</span>
        )}
        <button
          onClick={onToggleCollapse}
          className={styles.collapseBtn}
          aria-label={collapsed ? 'Étendre la sidebar' : 'Réduire la sidebar'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </div>
  );
};

export default SidebarFooter;