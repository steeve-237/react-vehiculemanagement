import React from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, Search } from 'lucide-react';
import { NotificationBell } from './NotificationBell';
import { UserMenu } from './UserMenu';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';
import styles from './Header.module.css';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuClick,
}) => {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <button
            onClick={onMenuClick}
            className={`${styles.menuBtn} menu-btn`}
            aria-label={t('header.menu') || 'Ouvrir la navigation'}
          >
            <Menu size={24} />
          </button>

          <img 
            src="/src/assets/logo.svg"
            alt="VehicleManager"
            className=" w-[2.5rem] h-[2.5rem] rounded-full mix-blend-color-dodge dark:mix-blend-screen object-contain"
          />

          <span className="bg-gradient-to-r text-2xl font-extrabold from-primary-600 via-primary-500 to-indigo-600 dark:from-primary-400 dark:via-primary-300 dark:to-indigo-400 bg-clip-text text-transparent">
            GDauto
          </span>

          <div className={styles.search}>
            <Search className={styles.searchIcon} size={18} />
            <input
              type="text"
              placeholder={t('header.search') || 'Rechercher...'}
              className={styles.searchInput}
              aria-label={t('header.search') || 'Rechercher'}
            />
          </div>
        </div>

        <div className={styles.right}>
          {/* ✅ Sélecteur de thème - direction vers le bas */}
          <ThemeSwitcher 
            variant="icon" 
            size="sm" 
            className={styles.actionBtn}
            direction="down"
            align="right"
          />
          
          <div className={styles.divider} />

          {/* ✅ Sélecteur de langue - direction vers le bas */}
          <LanguageSwitcher 
            variant="icon" 
            size="sm" 
            className={styles.actionBtn}
            direction="down"
            align="right"
          />
          
          <div className={styles.divider} />
          
          <NotificationBell />
          <div className={styles.divider} />
          <UserMenu />
        </div>
      </div>
    </header>
  );
};

export default Header;