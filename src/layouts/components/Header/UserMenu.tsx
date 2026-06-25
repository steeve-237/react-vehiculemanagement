import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'next-themes';
import { 
  ChevronDown,
  Settings, 
  LogOut,
  Shield,
  Bell,
  UserCircle,
  HelpCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import styles from './UserMenu.module.css';

export const UserMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { resolvedTheme } = useTheme();
  const menuRef = useRef<HTMLDivElement>(null);
  const isDark = resolvedTheme === 'dark';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const userInitial = user?.full_name?.charAt(0) || user?.username?.charAt(0) || 'U';
  const userDisplayName = user?.full_name || user?.username || t('common.user') || 'Utilisateur';
  const userRole = user?.user_type_display || user?.user_type || '';

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <div className={styles.container} ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(styles.trigger, isDark && styles.triggerDark)}
        aria-expanded={isOpen}
        aria-label={t('header.profile') || 'Menu utilisateur'}
      >
        <div className={cn(styles.avatar, isDark && styles.avatarDark)}>
          {userInitial}
        </div>
        <ChevronDown 
          size={16} 
          className={cn(styles.chevron, isOpen && styles.chevronOpen, isDark && styles.chevronDark)} 
        />
      </button>

      {isOpen && (
        <div className={cn(styles.dropdown, isDark && styles.dropdownDark)}>
          <div className={cn(styles.userInfo, isDark && styles.userInfoDark)}>
            <div className={cn(styles.avatarLarge, isDark && styles.avatarLargeDark)}>
              {userInitial}
            </div>
            <div className={cn(styles.userName, isDark && styles.userNameDark)}>
              {userDisplayName}
            </div>
            <div className={cn(styles.userEmail, isDark && styles.userEmailDark)}>
              {user?.email}
            </div>
            {userRole && (
              <span className={cn(styles.userRole, isDark && styles.userRoleDark)}>
                {userRole}
              </span>
            )}
          </div>

          <div className={cn(styles.dropdownDivider, isDark && styles.dropdownDividerDark)} />

          <button
            onClick={() => handleNavigation('/profile')}
            className={cn(styles.dropdownItem, isDark && styles.dropdownItemDark)}
          >
            <UserCircle className={cn(styles.dropdownItemIcon, isDark && styles.dropdownItemIconDark)} size={16} />
            {t('header.profile') || 'Profil'}
          </button>

          <button
            onClick={() => handleNavigation('/settings')}
            className={cn(styles.dropdownItem, isDark && styles.dropdownItemDark)}
          >
            <Settings className={cn(styles.dropdownItemIcon, isDark && styles.dropdownItemIconDark)} size={16} />
            {t('header.settings') || 'Paramètres'}
          </button>

          {user?.is_verified && (
            <button
              onClick={() => handleNavigation('/security')}
              className={cn(styles.dropdownItem, isDark && styles.dropdownItemDark)}
            >
              <Shield className={cn(styles.dropdownItemIcon, isDark && styles.dropdownItemIconDark)} size={16} />
              {t('header.security') || 'Sécurité'}
            </button>
          )}

          <button
            onClick={() => handleNavigation('/notifications')}
            className={cn(styles.dropdownItem, isDark && styles.dropdownItemDark)}
          >
            <Bell className={cn(styles.dropdownItemIcon, isDark && styles.dropdownItemIconDark)} size={16} />
            {t('header.notifications') || 'Notifications'}
          </button>

          <button
            onClick={() => handleNavigation('/help')}
            className={cn(styles.dropdownItem, isDark && styles.dropdownItemDark)}
          >
            <HelpCircle className={cn(styles.dropdownItemIcon, isDark && styles.dropdownItemIconDark)} size={16} />
            {t('header.help') || 'Aide'}
          </button>

          <div className={cn(styles.dropdownDivider, isDark && styles.dropdownDividerDark)} />

          <button
            onClick={handleLogout}
            className={cn(styles.dropdownItem, styles.dropdownItemDanger, isDark && styles.dropdownItemDark)}
          >
            <LogOut className={cn(styles.dropdownItemIcon, isDark && styles.dropdownItemIconDark)} size={16} />
            {t('header.logout') || 'Déconnexion'}
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;