import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
export { ThemeProvider, useTheme } from 'next-themes';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Globe, Moon, Sun, Bell, Shield, LogOut } from 'lucide-react';
import { useTheme } from 'next-themes';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { t, i18n } = useTranslation();
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    marketing: false,
  });

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    toast.success(`Langue changée en ${lang === 'fr' ? 'Français' : 'English'}`);
  };

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
    toast.success('Préférences mises à jour');
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Paramètres</h1>
        <Button variant="outline" className="text-red-500 hover:text-red-600">
          <LogOut className="h-4 w-4 mr-2" />
          Déconnexion
        </Button>
      </div>

      {/* Apparence */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg mr-3">
              {resolvedTheme === 'dark' ? (
                <Moon className="h-4 w-4 text-primary-600" />
              ) : (
                <Sun className="h-4 w-4 text-primary-600" />
              )}
            </div>
            Apparence
          </CardTitle>
          <CardDescription>
            Personnalisez l'apparence de l'application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Thème</Label>
              <p className="text-sm text-muted-foreground">
                {theme === 'light' ? 'Clair' : theme === 'dark' ? 'Sombre' : 'Système'}
              </p>
            </div>
            <div className="flex space-x-2">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('light')}
                className="w-10 h-10 p-0"
              >
                <Sun className="h-4 w-4" />
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('dark')}
                className="w-10 h-10 p-0"
              >
                <Moon className="h-4 w-4" />
              </Button>
              <Button
                variant={theme === 'system' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('system')}
                className="w-10 h-10 p-0"
              >
                <Globe className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Langue */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg mr-3">
              <Globe className="h-4 w-4 text-blue-600" />
            </div>
            Langue
          </CardTitle>
          <CardDescription>
            Choisissez votre langue préférée
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={i18n.language}
            onValueChange={handleLanguageChange}
          >
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Langue" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fr">🇫🇷 Français</SelectItem>
              <SelectItem value="en">🇬🇧 English</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg mr-3">
              <Bell className="h-4 w-4 text-purple-600" />
            </div>
            Notifications
          </CardTitle>
          <CardDescription>
            Gérez vos préférences de notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Notifications par email</Label>
              <p className="text-sm text-muted-foreground">
                Recevez des notifications par email
              </p>
            </div>
            <Switch
              checked={notifications.email}
              onCheckedChange={() => handleNotificationToggle('email')}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Notifications par SMS</Label>
              <p className="text-sm text-muted-foreground">
                Recevez des notifications par SMS
              </p>
            </div>
            <Switch
              checked={notifications.sms}
              onCheckedChange={() => handleNotificationToggle('sms')}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Notifications push</Label>
              <p className="text-sm text-muted-foreground">
                Recevez des notifications push
              </p>
            </div>
            <Switch
              checked={notifications.push}
              onCheckedChange={() => handleNotificationToggle('push')}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Marketing</Label>
              <p className="text-sm text-muted-foreground">
                Recevez des offres promotionnelles
              </p>
            </div>
            <Switch
              checked={notifications.marketing}
              onCheckedChange={() => handleNotificationToggle('marketing')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Sécurité */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg mr-3">
              <Shield className="h-4 w-4 text-green-600" />
            </div>
            Sécurité
          </CardTitle>
          <CardDescription>
            Gérez la sécurité de votre compte
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Mot de passe actuel</Label>
            <Input id="current-password" type="password" placeholder="••••••••" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">Nouveau mot de passe</Label>
            <Input id="new-password" type="password" placeholder="••••••••" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirmer le mot de passe</Label>
            <Input id="confirm-password" type="password" placeholder="••••••••" />
          </div>
          <Button>Changer le mot de passe</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;