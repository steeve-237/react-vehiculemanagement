// src/layouts/components/Sidebar/SidebarNav.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Car,
  Calendar,
  ShoppingCart,
  Wrench,
  Users,
  Tag,
  FolderTree,
  User,
  Settings,
  // ✅ NOUVEAUX ICÔNES
  FileText,
  ClipboardList,
} from 'lucide-react';
import { NavItem } from './NavItem';
import styles from './Sidebar.module.css';

interface SidebarNavProps {
  collapsed?: boolean;
  onItemClick?: () => void;
}

interface NavItemType {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  roles?: string[];
}

export const SidebarNav: React.FC<SidebarNavProps> = ({ 
  collapsed, 
  onItemClick 
}) => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const isAdmin = user?.user_type === 'admin' || user?.user_type === 'superuser';
  const isAgent = user?.user_type === 'agent' || user?.user_type === 'admin';
  const isClient = user?.user_type === 'client';

  const mainItems: NavItemType[] = [
    { 
      label: t('nav.dashboard'), 
      icon: <LayoutDashboard size={20} />, 
      path: '/dashboard' 
    },
    { 
      label: t('nav.vehicles'), 
      icon: <Car size={20} />, 
      path: '/vehicles' 
    },
  ];

  // ✅ Items pour les clients
  const clientItems: NavItemType[] = [
    { 
      label: 'Mes demandes', 
      icon: <FileText size={20} />, 
      path: '/requests' 
    },
  ];

  // ✅ Items pour les agents
  const agentItems: NavItemType[] = [
    { 
      label: 'Gestion des demandes', 
      icon: <ClipboardList size={20} />, 
      path: '/agent/requests' 
    },
    { 
      label: t('nav.rentals'), 
      icon: <Calendar size={20} />, 
      path: '/rentals' 
    },
    { 
      label: t('nav.sales'), 
      icon: <ShoppingCart size={20} />, 
      path: '/sales' 
    },
    { 
      label: t('nav.services'), 
      icon: <Wrench size={20} />, 
      path: '/services' 
    },
  ];

  const adminItems: NavItemType[] = [
    { 
      label: t('nav.users'), 
      icon: <Users size={20} />, 
      path: '/users',
      roles: ['admin', 'super_admin'] 
    },
    { 
      label: t('nav.brands'), 
      icon: <Tag size={20} />, 
      path: '/brands',
      roles: ['admin', 'super_admin'] 
    },
    { 
      label: t('nav.categories'), 
      icon: <FolderTree size={20} />, 
      path: '/categories',
      roles: ['admin', 'super_admin'] 
    },
  ];

  const userItems: NavItemType[] = [
    { label: t('nav.profile'), icon: <User size={20} />, path: '/profile' },
    { label: t('nav.settings'), icon: <Settings size={20} />, path: '/settings' },
  ];

  // ✅ Déterminer les items à afficher selon le rôle
  const getItems = () => {
    const items = [...mainItems];

    if (isClient) {
      items.push(...clientItems);
    }

    if (isAgent) {
      items.push(...agentItems);
    }

    if (isAdmin) {
      items.push(...adminItems);
    }

    return items;
  };

  return (
    <nav className={styles.nav}>
      <ul className={styles.navList}>
        {getItems().map((item) => (
          <NavItem 
            key={item.path} 
            {...item} 
            collapsed={collapsed}
            onClick={onItemClick}
          />
        ))}
      </ul>

      <div className={styles.navDivider} />

      <ul className={styles.navList}>
        {userItems.map((item) => (
          <NavItem 
            key={item.path} 
            {...item} 
            collapsed={collapsed}
            onClick={onItemClick}
          />
        ))}
      </ul>
    </nav>
  );
};

export default SidebarNav;