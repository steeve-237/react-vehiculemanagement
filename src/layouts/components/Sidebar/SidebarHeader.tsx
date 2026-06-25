import React from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import styles from './Sidebar.module.css';

interface SidebarHeaderProps {
  onClose?: () => void;
  collapsed?: boolean;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({ 
  onClose, 
  collapsed 
}) => {
  const { t } = useTranslation();

  return (
    <div className={styles.header}>
      <div className={styles.logo}>
        <img 
          src="/src/assets/logo.svg"
          alt="VehicleManager"
          className=" w-[4rem] h-[4rem] rounded-full mix-blend-soft-light object-contain "
        />
        {!collapsed && (
          <span className={styles.logoText}>
            GD<span className={styles.logoHighlight}>auto</span>
          </span>
        )}
      </div>
      <div className={styles.headerActions}>
        <button
          onClick={onClose}
          className={styles.closeBtn}
          aria-label={t('common.close') || 'Fermer'}
        >
          <X size={24} />
        </button>
      </div>
    </div>
  );
};

export default SidebarHeader;