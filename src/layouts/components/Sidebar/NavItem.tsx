import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import styles from './Sidebar.module.css';

interface NavItemProps {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  collapsed?: boolean;
  onClick?: () => void;
  className?: string;
}

export const NavItem: React.FC<NavItemProps> = ({
  label,
  icon,
  path,
  badge,
  collapsed,
  onClick,
  className,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (() => {
    if (path === '/dashboard') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  })();

  const handleClick = () => {
    navigate(path);
    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        styles.navItem,
        isActive && styles.navItemActive,
        className
      )}
      aria-current={isActive ? 'page' : undefined}
    >
      <span className={cn(styles.navIcon, isActive && styles.navIconActive)}>
        {icon}
      </span>
      <span className={styles.navLabel}>{label}</span>
      {badge && <span className={styles.navBadge}>{badge}</span>}
      {isActive && <span className={styles.navIndicator} />}
    </button>
  );
};