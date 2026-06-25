// src/pages/Register.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { 
  Car, 
  Lock, 
  AlertCircle, 
  User, 
  Sparkles,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Fingerprint,
  ChevronRight,
  Moon,
  Sun,
  Monitor,
  Fuel,
  TrendingUp,
  Navigation,
  Phone,
  Globe,
  XCircle,
  Check,
  X,
} from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';

// ✅ Type pour les erreurs de champ
type FieldErrors = {
  username?: string[];
  email?: string[];
  password?: string[];
  first_name?: string[];
  last_name?: string[];
  phone?: string[];
  confirm_password?: string[];
  [key: string]: string[] | undefined;
};

// ✅ Langues disponibles
const languages = [
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
];

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const { t, i18n } = useTranslation();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const navigate = useNavigate();
  
  const isDark = resolvedTheme === 'dark';
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFocused, setIsFocused] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ x: number; y: number; size: number; speed: number; opacity: number; type: 'car' | 'road' | 'signal' }>>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const currentLang = i18n.language;

  // ✅ Génération des particules
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random() * 0.3 + 0.05,
      type: ['car', 'road', 'signal'][Math.floor(Math.random() * 3)] as 'car' | 'road' | 'signal',
    }));
    setParticles(newParticles);
  }, []);

  // ✅ Animation des particules
  useEffect(() => {
    if (!containerRef.current) return;
    let animationFrame: number;
    let startTime = Date.now();

    const animateParticles = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      setParticles(prev => 
        prev.map(p => ({
          ...p,
          y: (p.y + p.speed * 0.15) % 100,
          x: p.x + Math.sin(elapsed * 0.5 + p.y * 0.1) * 0.03,
          opacity: p.opacity + Math.sin(elapsed + p.x) * 0.01,
        }))
      );
      animationFrame = requestAnimationFrame(animateParticles);
    };

    animateParticles();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // ✅ Effet de route pour le canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let offset = 0;
    const animateRoad = () => {
      const w = canvas.width;
      const h = canvas.height;
      
      ctx.clearRect(0, 0, w, h);
      
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
      ctx.lineWidth = 2;
      ctx.setLineDash([20, 30]);
      ctx.lineDashOffset = -offset;
      
      for (let i = 0; i < 10; i++) {
        const y = (i * 50 + offset) % (h + 50) - 25;
        ctx.beginPath();
        ctx.moveTo(w * 0.2, y);
        ctx.lineTo(w * 0.8, y);
        ctx.stroke();
      }
      
      offset += 0.5;
      requestAnimationFrame(animateRoad);
    };

    animateRoad();
  }, [isDark]);

  // ✅ Suivi de la souris pour l'effet parallaxe
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 25,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 25,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // ✅ Nettoyer les erreurs de champ
  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  // ✅ Vérification de la force du mot de passe
  const getPasswordStrength = (password: string): { score: number; label: string; color: string } => {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score++;
    
    const labels = {
      weak: t('auth.password_requirements.weak') || 'Faible',
      medium: t('auth.password_requirements.medium') || 'Moyen',
      strong: t('auth.password_requirements.strong') || 'Fort',
      very_strong: t('auth.password_requirements.very_strong') || 'Très fort',
    };
    
    const colors = {
      weak: 'bg-red-500',
      medium: 'bg-orange-500',
      strong: 'bg-yellow-500',
      very_strong: 'bg-green-500',
    };
    
    if (score <= 2) return { score, label: labels.weak, color: colors.weak };
    if (score === 3) return { score, label: labels.medium, color: colors.medium };
    if (score === 4) return { score, label: labels.strong, color: colors.strong };
    return { score, label: labels.very_strong, color: colors.very_strong };
  };

  const passwordStrength = getPasswordStrength(password);

  // ✅ Toggle thème
  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  // ✅ Toggle langue (sans dropdown)
  const toggleLanguage = () => {
    const nextLang = currentLang === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(nextLang);
  };

  const getThemeIcon = () => {
    if (resolvedTheme === 'light') return <Sun className="h-4 w-4" />;
    if (resolvedTheme === 'dark') return <Moon className="h-4 w-4" />;
    return <Monitor className="h-4 w-4" />;
  };

  const getLanguageLabel = () => {
    const lang = languages.find(l => l.code === currentLang);
    return lang ? lang.label : 'FR';
  };

  const getLanguageFlag = () => {
    const lang = languages.find(l => l.code === currentLang);
    return lang ? lang.flag : '🇫🇷';
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setIsLoading(true);

    // ✅ Validations
    if (!username.trim()) {
      setFieldErrors({ username: [t('auth.field_errors.username_required') || "Le nom d'utilisateur est obligatoire."] });
      setIsLoading(false);
      return;
    }

    if (!email.trim()) {
      setFieldErrors({ email: [t('auth.field_errors.email_required') || "L'email est obligatoire."] });
      setIsLoading(false);
      return;
    }

    if (!password) {
      setFieldErrors({ password: [t('auth.field_errors.password_required') || 'Le mot de passe est obligatoire.'] });
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setFieldErrors({ confirm_password: [t('auth.field_errors.password_mismatch') || 'Les mots de passe ne correspondent pas.'] });
      setIsLoading(false);
      return;
    }

    const data = {
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      first_name: first_name.trim() || "",
      last_name: last_name.trim() || "",
      phone: phone.trim() || "",
    };

    try {

      register(data)
      
      setIsSuccess(true);
      
      navigate('/login')
      
    } catch (err: any) {
      const errorData = err.response?.data;
      
      if (errorData && typeof errorData === 'object') {
        let hasFieldErrors = false;
        const newFieldErrors: FieldErrors = {};
        
        for (const [field, value] of Object.entries(errorData)) {
          if (Array.isArray(value) && value.length > 0) {
            newFieldErrors[field] = value;
            hasFieldErrors = true;
          } else if (typeof value === 'string') {
            newFieldErrors[field] = [value];
            hasFieldErrors = true;
          }
        }
        
        if (hasFieldErrors) {
          setFieldErrors(newFieldErrors);
          setError(t('auth.field_errors.correct_fields') || 'Veuillez corriger les champs en erreur.');
        } else {
          setError(err.message || t('auth.register_error') || "Erreur lors de l'inscription");
        }
      } else {
        setError(err.message || t('auth.register_error') || "Erreur lors de l'inscription");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4"
    >
      {/* ============================================================
          CANVAS - ROUTE ANIMÉE
          ============================================================ */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.3 }}
      />

      {/* ============================================================
          PARTICULES AUTOMOBILE
          ============================================================ */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              opacity: p.opacity,
              transition: 'all 0.1s ease',
            }}
          >
            {p.type === 'car' && (
              <Car className="h-3 w-3 text-primary-400/30" />
            )}
            {p.type === 'road' && (
              <div className="w-4 h-0.5 bg-primary-400/20 rounded-full" />
            )}
            {p.type === 'signal' && (
              <div className="w-1 h-3 bg-primary-400/20 rounded-full" />
            )}
          </div>
        ))}
      </div>

      {/* ============================================================
          EFFET DE FOND
          ============================================================ */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary-500/5 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] rounded-full bg-violet-500/5 blur-3xl" />
      </div>

      {/* ============================================================
          EFFET PARALLAXE
          ============================================================ */}
      <div 
        className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px)`,
        }}
      >
        <div className="absolute top-10 left-10 opacity-5">
          <Car className="h-32 w-32 text-primary-500 rotate-12" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-5">
          <Car className="h-24 w-24 text-indigo-500 -rotate-12" />
        </div>
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/10 to-transparent" />
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/10 to-transparent" />
      </div>

      {/* ============================================================
          CARTE D'INSCRIPTION
          ============================================================ */}
      <div 
        ref={cardRef}
        className="relative w-full max-w-md"
        style={{
          transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
        }}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-indigo-500 to-violet-500 rounded-2xl blur-2xl opacity-20 animate-pulse-slow" />
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary-500/10 to-transparent" />

        <Card className="relative overflow-hidden border-0 shadow-2xl shadow-primary-500/20 dark:shadow-primary-500/10 bg-gradient-to-br from-white/95 to-slate-50/95 dark:from-slate-900/95 dark:to-slate-800/95 backdrop-blur-xl">
          {/* ============================================================
              BANDEAU SUPERIEUR
              ============================================================ */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-indigo-500 to-violet-500 animate-shimmer" />
          <div className="absolute top-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

          {/* ============================================================
              BOUTONS THEME ET LANGUE (comme dans Login)
              ============================================================ */}
          <button
            onClick={toggleTheme}
            className="absolute top-4 right-4 p-2 rounded-full bg-primary-100/50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 hover:bg-primary-200/50 dark:hover:bg-primary-800/30 transition-all duration-300 hover:scale-110 active:scale-95 hover:rotate-12 z-10"
            aria-label="Changer le thème"
          >
            {getThemeIcon()}
          </button>

          <button
            onClick={toggleLanguage}
            className="absolute top-4 left-4 p-2 rounded-full bg-primary-100/50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 hover:bg-primary-200/50 dark:hover:bg-primary-800/30 transition-all duration-300 hover:scale-110 active:scale-95 hover:rotate-12 z-10 flex items-center gap-1.5"
            aria-label="Changer la langue"
          >
            <span className="text-base">{getLanguageFlag()}</span>
            <span className="text-xs font-medium">{getLanguageLabel()}</span>
          </button>

          <CardHeader className="relative space-y-4 text-center pt-4 pb-4">
            {/* ============================================================
                LOGO
                ============================================================ */}
            <div className="flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/20 animate-spin-slow" style={{ animationDuration: '20s' }} />
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/10 animate-spin-slow" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
                
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                <div className="relative p-0 bg-gradient-to-br from-primary-500/20 to-indigo-500/20 dark:from-primary-500/30 dark:to-indigo-500/30 rounded-full border-2 border-primary-200/30 dark:border-primary-800/30 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-2xl group-hover:shadow-primary-500/20">
                  <img 
                    src="/src/assets/logo.svg"
                    alt="GDauto"
                    className="w-[6rem] h-[6rem] rounded-full mix-blend-soft-light object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute -bottom-1 -right-1 animate-bounce-slow">
                    <Sparkles className="h-4 w-4 text-primary-400" />
                  </div>
                </div>
                
                <div className="absolute -top-2 -right-2">
                  <div className="flex items-center gap-0.5">
                    <div className="w-1 h-6 bg-gradient-to-b from-primary-400 to-transparent rounded-full animate-pulse" />
                    <div className="w-1 h-4 bg-gradient-to-b from-primary-400 to-transparent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-1 h-2 bg-gradient-to-b from-primary-400 to-transparent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                TITRE
                ============================================================ */}
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-indigo-600 dark:from-primary-400 dark:via-primary-300 dark:to-indigo-400 bg-clip-text text-transparent">
                  GDauto
                </span>
              </CardTitle>
            </div>

            {/* ============================================================
                BADGE PERFORMANCE
                ============================================================ */}
            <div className="inline-flex items-center gap-2 mx-auto px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-50/80 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 border border-emerald-200/50 dark:border-emerald-800/30 backdrop-blur-sm">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" style={{ animationDelay: '0.15s' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
              </div>
              <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                {t('login.performance_mode') || 'Mode Performance'}
              </span>
              <TrendingUp className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
            </div>
          </CardHeader>

          <CardContent className="relative pb-8">
            <form onSubmit={handleSubmit} className="space-y-4 p-4"> 
              
              {/* ✅ ERREUR GLOBALE */}
              {error && (
                <Alert variant="destructive" className="animate-shake border-0 bg-red-50/80 dark:bg-red-950/30 backdrop-blur-sm">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-sm font-medium whitespace-pre-line">{error}</AlertDescription>
                </Alert>
              )}

              {/* ✅ SUCCÈS */}
              {isSuccess && (
                <Alert className="border-0 bg-emerald-50/80 dark:bg-emerald-950/30 backdrop-blur-sm animate-fadeIn">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <AlertDescription className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {t('auth.register_success') || 'Inscription réussie ! Redirection vers la connexion...'}
                  </AlertDescription>
                </Alert>
              )}

              {/* ============================================================
                  PRÉNOM
                  ============================================================ */}
              <div className="space-y-2">
                <Label htmlFor="first_name" className="text-sm font-medium flex items-center gap-2">
                  <User className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                  {t('user.first_name') || 'Prénom'}
                </Label>
                <div className="relative group">
                  <div className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-md transition-opacity duration-500",
                    isFocused === 'first_name' ? 'opacity-100' : 'opacity-0'
                  )} />
                  <div className="relative">
                    {/* ✅ Icône nette */}
                    <User className={cn(
                      "absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-300",
                      isFocused === 'first_name' 
                        ? 'text-primary-500 scale-110' 
                        : 'text-gray-400 dark:text-gray-500'  // ✅ Couleur nette
                    )} />
                    <Input
                      id="first_name"
                      type="text"
                      placeholder="Jean"
                      className={cn(
                        "pl-11 pr-4 py-6 rounded-xl border-2 transition-all duration-300",
                        "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm",
                        "focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10",
                        isFocused === 'first_name' && "border-primary-500 shadow-lg shadow-primary-500/10",
                        "hover:border-primary-300 dark:hover:border-primary-700",
                        "group-hover:border-primary-300/50"
                      )}
                      value={first_name}
                      onChange={(e) => setFirstName(e.target.value)}
                      onFocus={() => setIsFocused('first_name')}
                      onBlur={() => setIsFocused(null)}
                      disabled={isLoading || isSuccess}
                    />
                    <div className={cn(
                      "absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 transition-opacity duration-300",
                      isFocused === 'first_name' ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="w-0.5 h-3 bg-primary-400 rounded-full animate-pulse" />
                      <div className="w-0.5 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-0.5 h-1 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  NOM
                  ============================================================ */}
              <div className="space-y-2">
                <Label htmlFor="last_name" className="text-sm font-medium flex items-center gap-2">
                  <User className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                  {t('user.last_name') || 'Nom'}
                </Label>
                <div className="relative group">
                  <div className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-md transition-opacity duration-500",
                    isFocused === 'last_name' ? 'opacity-100' : 'opacity-0'
                  )} />
                  <div className="relative">
                    {/* ✅ Icône nette */}
                    <User className={cn(
                      "absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-300",
                      isFocused === 'last_name' 
                        ? 'text-primary-500 scale-110' 
                        : 'text-gray-400 dark:text-gray-500'
                    )} />
                    <Input
                      id="last_name"
                      type="text"
                      placeholder="Dupont"
                      className={cn(
                        "pl-11 pr-4 py-6 rounded-xl border-2 transition-all duration-300",
                        "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm",
                        "focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10",
                        isFocused === 'last_name' && "border-primary-500 shadow-lg shadow-primary-500/10",
                        "hover:border-primary-300 dark:hover:border-primary-700",
                        "group-hover:border-primary-300/50"
                      )}
                      value={last_name}
                      onChange={(e) => setLastName(e.target.value)}
                      onFocus={() => setIsFocused('last_name')}
                      onBlur={() => setIsFocused(null)}
                      disabled={isLoading || isSuccess}
                    />
                    <div className={cn(
                      "absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 transition-opacity duration-300",
                      isFocused === 'last_name' ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="w-0.5 h-3 bg-primary-400 rounded-full animate-pulse" />
                      <div className="w-0.5 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-0.5 h-1 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  NOM D'UTILISATEUR
                  ============================================================ */}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium flex items-center gap-2">
                  <User className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                  {t('auth.username') || "Nom d'utilisateur"} *
                </Label>
                <div className="relative group">
                  <div className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-md transition-opacity duration-500",
                    isFocused === 'username' ? 'opacity-100' : 'opacity-0'
                  )} />
                  <div className="relative">
                    {/* ✅ Icône nette */}
                    <User className={cn(
                      "absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-300",
                      isFocused === 'username' 
                        ? 'text-primary-500 scale-110' 
                        : 'text-gray-400 dark:text-gray-500'
                    )} />
                    <Input
                      id="username"
                      type="text"
                      placeholder="john_doe"
                      className={cn(
                        "pl-11 pr-4 py-6 rounded-xl border-2 transition-all duration-300",
                        "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm",
                        "focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10",
                        isFocused === 'username' && "border-primary-500 shadow-lg shadow-primary-500/10",
                        "hover:border-primary-300 dark:hover:border-primary-700",
                        "group-hover:border-primary-300/50",
                        fieldErrors.username && "border-red-500"
                      )}
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        clearFieldError('username');
                      }}
                      onFocus={() => setIsFocused('username')}
                      onBlur={() => setIsFocused(null)}
                      required
                      disabled={isLoading || isSuccess}
                    />
                    <div className={cn(
                      "absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 transition-opacity duration-300",
                      isFocused === 'username' ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="w-0.5 h-3 bg-primary-400 rounded-full animate-pulse" />
                      <div className="w-0.5 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-0.5 h-1 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                    {fieldErrors.username && (
                      <XCircle className="absolute right-12 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
                {fieldErrors.username && (
                  <div className="space-y-1">
                    {fieldErrors.username.map((msg, index) => (
                      <p key={index} className="text-xs text-red-500 flex items-start gap-1">
                        <AlertCircle className="h-3 w-3 flex-shrink-0 mt-0.5" />
                        <span>{msg}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* ============================================================
                  EMAIL
                  ============================================================ */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                  {t('auth.email') || 'Email'} *
                </Label>
                <div className="relative group">
                  <div className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-md transition-opacity duration-500",
                    isFocused === 'email' ? 'opacity-100' : 'opacity-0'
                  )} />
                  <div className="relative">
                    {/* ✅ Icône nette */}
                    <Mail className={cn(
                      "absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-300",
                      isFocused === 'email' 
                        ? 'text-primary-500 scale-110' 
                        : 'text-gray-400 dark:text-gray-500'
                    )} />
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className={cn(
                        "pl-11 pr-4 py-6 rounded-xl border-2 transition-all duration-300",
                        "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm",
                        "focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10",
                        isFocused === 'email' && "border-primary-500 shadow-lg shadow-primary-500/10",
                        "hover:border-primary-300 dark:hover:border-primary-700",
                        "group-hover:border-primary-300/50",
                        fieldErrors.email && "border-red-500"
                      )}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      onFocus={() => setIsFocused('email')}
                      onBlur={() => setIsFocused(null)}
                      required
                      disabled={isLoading || isSuccess}
                    />
                    <div className={cn(
                      "absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 transition-opacity duration-300",
                      isFocused === 'email' ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="w-0.5 h-3 bg-primary-400 rounded-full animate-pulse" />
                      <div className="w-0.5 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-0.5 h-1 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                    {fieldErrors.email && (
                      <XCircle className="absolute right-12 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
                {fieldErrors.email && (
                  <div className="space-y-1">
                    {fieldErrors.email.map((msg, index) => (
                      <p key={index} className="text-xs text-red-500 flex items-start gap-1">
                        <AlertCircle className="h-3 w-3 flex-shrink-0 mt-0.5" />
                        <span>{msg}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* ============================================================
                  TÉLÉPHONE
                  ============================================================ */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                  {t('user.phone') || 'Téléphone'}
                </Label>
                <div className="relative group">
                  <div className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-md transition-opacity duration-500",
                    isFocused === 'phone' ? 'opacity-100' : 'opacity-0'
                  )} />
                  <div className="relative">
                    {/* ✅ Icône nette */}
                    <Phone className={cn(
                      "absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-300",
                      isFocused === 'phone' 
                        ? 'text-primary-500 scale-110' 
                        : 'text-gray-400 dark:text-gray-500'
                    )} />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+237 675 09 60 90"
                      className={cn(
                        "pl-11 pr-4 py-6 rounded-xl border-2 transition-all duration-300",
                        "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm",
                        "focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10",
                        isFocused === 'phone' && "border-primary-500 shadow-lg shadow-primary-500/10",
                        "hover:border-primary-300 dark:hover:border-primary-700",
                        "group-hover:border-primary-300/50"
                      )}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onFocus={() => setIsFocused('phone')}
                      onBlur={() => setIsFocused(null)}
                      disabled={isLoading || isSuccess}
                    />
                    <div className={cn(
                      "absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 transition-opacity duration-300",
                      isFocused === 'phone' ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="w-0.5 h-3 bg-primary-400 rounded-full animate-pulse" />
                      <div className="w-0.5 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-0.5 h-1 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  MOT DE PASSE
                  ============================================================ */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                  {t('auth.password') || 'Mot de passe'} *
                </Label>
                <div className="relative group">
                  <div className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-md transition-opacity duration-500",
                    isFocused === 'password' ? 'opacity-100' : 'opacity-0'
                  )} />
                  <div className="relative">
                    {/* ✅ Icône nette */}
                    <Lock className={cn(
                      "absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-300",
                      isFocused === 'password' 
                        ? 'text-primary-500 scale-110' 
                        : 'text-gray-400 dark:text-gray-500'
                    )} />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className={cn(
                        "pl-11 pr-12 py-6 rounded-xl border-2 transition-all duration-300",
                        "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm",
                        "focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10",
                        isFocused === 'password' && "border-primary-500 shadow-lg shadow-primary-500/10",
                        "hover:border-primary-300 dark:hover:border-primary-700",
                        "group-hover:border-primary-300/50",
                        fieldErrors.password && "border-red-500"
                      )}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        clearFieldError('password');
                      }}
                      onFocus={() => setIsFocused('password')}
                      onBlur={() => setIsFocused(null)}
                      required
                      disabled={isLoading || isSuccess}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={cn(
                        "absolute right-4 top-1/2 transform -translate-y-1/2",
                        "text-gray-400 dark:text-gray-500 hover:text-foreground transition-colors duration-300",
                        "hover:scale-110 active:scale-95"
                      )}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <div className={cn(
                      "absolute right-12 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 transition-opacity duration-300",
                      isFocused === 'password' ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="w-0.5 h-3 bg-primary-400 rounded-full animate-pulse" />
                      <div className="w-0.5 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-0.5 h-1 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                    {fieldErrors.password && (
                      <XCircle className="absolute right-20 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
                {fieldErrors.password && (
                  <div className="space-y-1">
                    {fieldErrors.password.map((msg, index) => (
                      <p key={index} className="text-xs text-red-500 flex items-start gap-1">
                        <AlertCircle className="h-3 w-3 flex-shrink-0 mt-0.5" />
                        <span>{msg}</span>
                      </p>
                    ))}
                  </div>
                )}

                {/* ✅ INDICATEURS DE SÉCURITÉ */}
                <div className="space-y-1.5 mt-2">
                  <div className="flex items-center gap-2 text-xs">
                    {password.length >= 8 ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : (
                      <X className="h-3 w-3 text-gray-300" />
                    )}
                    <span className={password.length >= 8 ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}>
                      {t('auth.password_requirements.min_length') || 'Au moins 8 caractères'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {/[a-z]/.test(password) && /[A-Z]/.test(password) ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : (
                      <X className="h-3 w-3 text-gray-300" />
                    )}
                    <span className={/[a-z]/.test(password) && /[A-Z]/.test(password) ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}>
                      {t('auth.password_requirements.uppercase_lowercase') || 'Majuscules et minuscules'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {/\d/.test(password) ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : (
                      <X className="h-3 w-3 text-gray-300" />
                    )}
                    <span className={/\d/.test(password) ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}>
                      {t('auth.password_requirements.digit') || 'Au moins un chiffre'}
                    </span>
                  </div>

                  {password.length > 0 && (
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {t('auth.password_requirements.password_strength') || 'Force du mot de passe'}
                        </span>
                        <span className={cn(
                          "font-medium",
                          passwordStrength.score <= 2 && "text-red-500",
                          passwordStrength.score === 3 && "text-orange-500",
                          passwordStrength.score === 4 && "text-yellow-600",
                          passwordStrength.score >= 5 && "text-green-500"
                        )}>
                          {passwordStrength.label}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full transition-all duration-500 rounded-full",
                            passwordStrength.color
                          )}
                          style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ============================================================
                  CONFIRMATION MOT DE PASSE
                  ============================================================ */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                  {t('auth.confirm_password') || 'Confirmer le mot de passe'} *
                </Label>
                <div className="relative group">
                  <div className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-md transition-opacity duration-500",
                    isFocused === 'confirmPassword' ? 'opacity-100' : 'opacity-0'
                  )} />
                  <div className="relative">
                    {/* ✅ Icône nette */}
                    <Lock className={cn(
                      "absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-300",
                      isFocused === 'confirmPassword' 
                        ? 'text-primary-500 scale-110' 
                        : 'text-gray-400 dark:text-gray-500'
                    )} />
                    <Input
                      id="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className={cn(
                        "pl-11 pr-4 py-6 rounded-xl border-2 transition-all duration-300",
                        "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm",
                        "focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10",
                        isFocused === 'confirmPassword' && "border-primary-500 shadow-lg shadow-primary-500/10",
                        "hover:border-primary-300 dark:hover:border-primary-700",
                        "group-hover:border-primary-300/50",
                        fieldErrors.confirm_password && "border-red-500"
                      )}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        clearFieldError('confirm_password');
                      }}
                      onFocus={() => setIsFocused('confirmPassword')}
                      onBlur={() => setIsFocused(null)}
                      required
                      disabled={isLoading || isSuccess}
                    />
                    <div className={cn(
                      "absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-0.5 transition-opacity duration-300",
                      isFocused === 'confirmPassword' ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="w-0.5 h-3 bg-primary-400 rounded-full animate-pulse" />
                      <div className="w-0.5 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                      <div className="w-0.5 h-1 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                    {fieldErrors.confirm_password && (
                      <XCircle className="absolute right-12 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
                {fieldErrors.confirm_password && (
                  <div className="space-y-1">
                    {fieldErrors.confirm_password.map((msg, index) => (
                      <p key={index} className="text-xs text-red-500 flex items-start gap-1">
                        <AlertCircle className="h-3 w-3 flex-shrink-0 mt-0.5" />
                        <span>{msg}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* ============================================================
                  BOUTON D'INSCRIPTION - AVEC ESPACEMENT SUPPLÉMENTAIRE
                  ============================================================ */}
              <div className="pt-2"> {/* ✅ pt-2 pour espace supplémentaire */}
                <Button 
                  type="submit" 
                  className={cn(
                    "w-full py-6 text-base font-semibold rounded-xl",
                    "relative overflow-hidden group",
                    "bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700",
                    "text-white shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50",
                    "transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]",
                    "disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100",
                    isSuccess && "bg-gradient-to-r from-emerald-500 to-teal-500"
                  )}
                  disabled={isLoading || isSuccess}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  
                  <span className="absolute inset-y-0 left-0 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-0.5 h-2/3 bg-white/30 rounded-full animate-pulse" />
                    <div className="w-0.5 h-1/2 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                    <div className="w-0.5 h-1/3 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                  </span>
                  
                  <span className="flex items-center justify-center gap-2 relative z-10">
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {t('common.loading') || 'Inscription en cours...'}
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 animate-bounce" />
                        {t('auth.register_success') || 'Inscription réussie !'}
                      </>
                    ) : (
                      <>
                        <Car className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        {t('auth.register_button') || "S'inscrire"}
                        <ArrowRight className={cn(
                          "h-4 w-4 transition-all duration-300",
                          "group-hover:translate-x-2 group-hover:scale-110"
                        )} />
                      </>
                    )}
                  </span>
                </Button>
              </div>

              {/* ============================================================
                  OPTIONS DE CONNEXION ALTERNATIVES - AVEC ESPACEMENT
                  ============================================================ */}
              <div> 
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-muted/30" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-4 py-1 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-muted-foreground rounded-full flex items-center gap-2">
                      <Globe className="h-3 w-3 text-gray-400 dark:text-gray-500" /> {/* ✅ Icône nette */}
                      {t('login.or_continue') || 'Ou continuez avec'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="py-5 rounded-xl border-2 hover:bg-primary-50 dark:hover:bg-primary-950/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
                >
                  <Fingerprint className="h-5 w-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
                  {t('login.biometric') || 'Biométrique'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="py-5 rounded-xl border-2 hover:bg-primary-50 dark:hover:bg-primary-950/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
                >
                  <Mail className="h-5 w-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
                  {t('login.magic_link') || 'Lien magique'}
                </Button>
              </div>

              {/* ============================================================
                  LIEN VERS LA CONNEXION - AVEC ESPACEMENT
                  ============================================================ */}
              <div className="text-center text-sm text-muted-foreground"> 
                {t('auth.already_have_account') || 'Déjà un compte ?'}{' '}
                <Link 
                  to="/login" 
                  className="text-primary-600 dark:text-primary-400 hover:underline font-semibold transition-all hover:scale-105 inline-flex items-center gap-1 group"
                >
                  {t('auth.login') || 'Se connecter'}
                  <ChevronRight className="h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-1 group-hover:scale-110" />
                </Link>
              </div>
            </form>
          </CardContent>

          {/* ============================================================
              PIED DE PAGE
              ============================================================ */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent animate-pulse-slow" />
          <div className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-500/0 via-primary-500/20 to-primary-500/0 animate-shimmer" />
          
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
            <div className="w-1 h-1 rounded-full bg-primary-400/20" />
            <div className="w-1 h-1 rounded-full bg-primary-400/30" />
            <div className="w-1 h-1 rounded-full bg-primary-400/40" />
            <div className="w-1 h-1 rounded-full bg-primary-400/30" />
            <div className="w-1 h-1 rounded-full bg-primary-400/20" />
          </div>
        </Card>
      </div>

      {/* ============================================================
          VERSION
          ============================================================ */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 text-[10px] text-muted-foreground/30 font-mono p-5">
        <span className="flex items-center gap-1">
          <Fuel className="h-3 w-3" />
          v2.4.0
        </span>
        <span className="text-muted-foreground/10">|</span>
        <span className="flex items-center gap-1">
          <Navigation className="h-3 w-3" />
          {t('login.powered_by') || 'Propulsé par'} GDauto
        </span>
      </div>

      {/* ============================================================
          STYLES GLOBAUX
          ============================================================ */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        .animate-spin-slow {
          animation: spin-slow linear infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default RegisterPage;