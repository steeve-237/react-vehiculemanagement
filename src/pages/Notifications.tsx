import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCheck, Clock, AlertCircle, Calendar, ShoppingCart, Wrench, User } from 'lucide-react';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'rental' | 'sale' | 'service' | 'account' | 'system';
  isRead: boolean;
  createdAt: string;
}

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'Nouvelle location',
      message: 'Le véhicule Toyota Corolla a été loué par Jean Dupont',
      type: 'rental',
      isRead: false,
      createdAt: '2024-01-15T10:30:00',
    },
    {
      id: 2,
      title: 'Vente confirmée',
      message: 'La vente du véhicule Honda Civic a été confirmée',
      type: 'sale',
      isRead: false,
      createdAt: '2024-01-15T09:15:00',
    },
    {
      id: 3,
      title: 'Service programmé',
      message: 'Maintenance du véhicule BMW Série 3 programmée',
      type: 'service',
      isRead: true,
      createdAt: '2024-01-14T16:45:00',
    },
    {
      id: 4,
      title: 'Compte vérifié',
      message: 'Votre compte a été vérifié avec succès',
      type: 'account',
      isRead: true,
      createdAt: '2024-01-14T14:20:00',
    },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'rental':
        return <Calendar className="h-5 w-5" />;
      case 'sale':
        return <ShoppingCart className="h-5 w-5" />;
      case 'service':
        return <Wrench className="h-5 w-5" />;
      case 'account':
        return <User className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'rental':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400';
      case 'sale':
        return 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400';
      case 'service':
        return 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400';
      case 'account':
        return 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400';
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bell className="h-6 w-6" />
          <h1 className="text-2xl font-bold">Notifications</h1>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="ml-2">
              {unreadCount} non lues
            </Badge>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllAsRead}>
            <CheckCheck className="h-4 w-4 mr-2" />
            Tout marquer comme lu
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="p-0">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Bell className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucune notification</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`flex items-start space-x-4 p-4 hover:bg-muted/50 transition-colors ${
                    !notif.isRead ? 'bg-primary-50 dark:bg-primary-900/5' : ''
                  }`}
                  onClick={() => markAsRead(notif.id)}
                >
                  <div className={`p-2 rounded-lg ${getColor(notif.type)}`}>
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium">{notif.title}</p>
                      <div className="flex items-center space-x-2">
                        {!notif.isRead && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        )}
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {new Date(notif.createdAt).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{notif.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationsPage;