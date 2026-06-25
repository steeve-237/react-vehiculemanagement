import React, { useState, useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { Sidebar } from './components/Sidebar/Sidebar';
import { Header } from './components/Header/Header';
import styles from './MainLayout.module.css';

export const MainLayout: React.FC = () => {
  const { t } = useTranslation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isSidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        const target = event.target as HTMLElement;
        if (!target.closest('.menu-btn')) {
          setIsSidebarOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSidebarOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed');
    if (saved) {
      setIsSidebarCollapsed(saved === 'true');
    }
  }, []);

  const handleToggleCollapse = () => {
    const newState = !isSidebarCollapsed;
    setIsSidebarCollapsed(newState);
    localStorage.setItem('sidebar-collapsed', String(newState));
  };

  return (
    <div className={styles.layout}>
      <div ref={sidebarRef}>
        <Sidebar
          isOpen={isSidebarOpen}
          isCollapsed={isSidebarCollapsed}
          onClose={() => setIsSidebarOpen(false)}
          onToggleCollapse={handleToggleCollapse}
        />
      </div>

      {isSidebarOpen && (
        <div 
          className={styles.overlay}
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className={cn(
        styles.content,
        isSidebarCollapsed && styles.contentCollapsed
      )}>
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        
        <main className={styles.pageContent}>
          <ProtectedRoute>
            <Outlet />
          </ProtectedRoute>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLeft}>
              <span className={styles.footerCopyright}>
                &copy; {new Date().getFullYear()} VehicleManager. {t('dashboard.footer.copyright') || 'Tous droits réservés.'}
              </span>
            </div>
            <div className={styles.footerRight}>
              <a href="#" className={styles.footerLink}>
                {t('common.legal') || 'Mentions légales'}
              </a>
              <span className={styles.footerSeparator}>|</span>
              <a href="#" className={styles.footerLink}>
                {t('common.privacy') || 'Politique de confidentialité'}
              </a>
              <span className={styles.footerSeparator}>|</span>
              <span className={styles.footerVersion}>v1.0.0</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;