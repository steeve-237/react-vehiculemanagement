import React from 'react';
import { cn } from '@/lib/utils';
import { SidebarHeader } from './SidebarHeader';
import { SidebarNav } from './SidebarNav';
import { SidebarFooter } from './SidebarFooter';
import styles from './Sidebar.module.css';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  isCollapsed,
  onClose,
  onToggleCollapse,
}) => {
  return (
    <>
      {isOpen && (
        <div 
          className={styles.sidebarOverlay}
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          styles.sidebar,
          isOpen && styles.sidebarOpen,
          isCollapsed && styles.sidebarCollapsed,
          "pb-2 h-screen"
        )}
        aria-label="Navigation principale"
      >
        <div className={styles.inner}>
          
          <SidebarHeader 
            onClose={onClose}
            collapsed={isCollapsed}
          />

          <SidebarNav 
            collapsed={isCollapsed}
            onItemClick={onClose}
          />
           
          <SidebarFooter 
            collapsed={isCollapsed}
            onToggleCollapse={onToggleCollapse}
          />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;