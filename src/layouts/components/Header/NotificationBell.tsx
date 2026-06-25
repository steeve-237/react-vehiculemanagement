import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell } from 'lucide-react';
import styles from './Header.module.css';

interface NotificationBellProps {
  unreadCount?: number;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({ 
  unreadCount = 0 
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <button
      onClick={() => navigate('/notifications')}
      className={styles.actionBtn}
      aria-label={`${unreadCount} ${t('header.notifications') || 'notifications'}`}
    >
      <Bell size={20} />
      {unreadCount > 0 && (
        <span className={styles.actionDot} />
      )}
    </button>
  );
};

export default NotificationBell;