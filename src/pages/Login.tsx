// src/pages/LoginPro.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardTitle} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { 
  Car, 
  Lock, 
  AlertCircle, 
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
  Globe,
  XCircle,
  AtSign,
  Smartphone,
  ShieldCheck,
  CircleCheck,
  Zap,
  Gem,
  Rocket,
  Award,
  Users,
  Infinity,
  Sparkle,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';

export const LoginPage: React.FC = () => {
  const { login, isLoading } = useAuth();
  const { t, i18n } = useTranslation();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const navigate = useNavigate();
  
  const isDark = resolvedTheme === 'dark';
  
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [isPhoneValid, setIsPhoneValid] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'email' | 'phone'>('email');
  const [rememberMe, setRememberMe] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ x: number; y: number; size: number; speed: number; opacity: number; type: 'car' | 'road' | 'signal' }>>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
      setEmailError("L'email est obligatoire.");
      setIsEmailValid(false);
      return false;
    }
    if (!regex.test(value)) {
      setEmailError("Veuillez entrer un email valide.");
      setIsEmailValid(false);
      return false;
    }
    setEmailError('');
    setIsEmailValid(true);
    return true;
  };

  const validatePhone = (value: string) => {
    if (!value) {
      setPhoneError("Le numéro de téléphone est obligatoire.");
      setIsPhoneValid(false);
      return false;
    }
    const clean = value.replace(/\s/g, '');
    if (clean.length < 9) {
      setPhoneError("Veuillez entrer un numéro de téléphone valide.");
      setIsPhoneValid(false);
      return false;
    }
    setPhoneError('');
    setIsPhoneValid(true);
    return true;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (value) validateEmail(value);
    else {
      setEmailError('');
      setIsEmailValid(false);
    }
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    if (value && value.replace(/\s/g, '').length >= 8) {
      setPhoneError('');
      setIsPhoneValid(true);
    } else {
      setIsPhoneValid(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSuccess(true);
    
    let isValid = false;
    let identifier = '';
    
    if (activeTab === 'email') {
      isValid = validateEmail(email);
      identifier = email;
      
    } else {
      isValid = validatePhone(phone);
      identifier = phone;
    }
    
    if (!isValid) {
      setIsSuccess(false);
      setError('Veuillez corriger les erreurs avant de continuer.');
      return;
    }
    
    try {
      await login(identifier, password, activeTab);
      navigate('/dashboard')
    } catch (err: any) {
      setIsSuccess(false);
      setError(err.message || 'Erreur de connexion');
    }
  };

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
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

  const languages = [
    { code: 'fr', label: 'FR', flag: '🇫🇷' },
    { code: 'en', label: 'EN', flag: '🇬🇧' },
  ];

  const currentLang = i18n.language;

  const toggleLanguage = () => {
    const nextLang = currentLang === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(nextLang);
  };

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 p-4"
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
          ORBES LUMINEUX
          ============================================================ */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] rounded-full bg-pink-500/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* ============================================================
          GRILLE DE FOND
          ============================================================ */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* ============================================================
          CARTE PRINCIPALE
          ============================================================ */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        className="relative w-full max-w-md"
        style={{
          transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
        }}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30 animate-pulse-slow" />
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-pink-500/30 rounded-3xl blur-xl" />

        <Card className="relative overflow-hidden border-0 bg-white/5 dark:bg-slate-900/50 backdrop-blur-2xl shadow-2xl shadow-indigo-500/20 rounded-3xl">
          {/* BANDEAU SUPÉRIEUR ANIMÉ */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-shimmer" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

          {/* ============================================================
              EN-TÊTE PREMIUM
              ============================================================ */}
          <div className="relative px-8 pt-8 pb-4 flex items-center justify-between">
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-indigo-600 dark:from-primary-400 dark:via-primary-300 dark:to-indigo-400 bg-clip-text text-transparent">
                  GDauto
                </span>
              </CardTitle>
              </div>
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.1, rotate: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-2xl shadow-indigo-500/30"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                <div className="relative p-0 bg-gradient-to-br from-primary-500/20 to-indigo-500/20 dark:from-primary-500/30 dark:to-indigo-500/30 rounded-full border-2 border-primary-200/30 dark:border-primary-800/30 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-2xl group-hover:shadow-primary-500/20">
                  <img 
                    src="/src/assets/logo.svg"
                    alt="GDauto"
                    className=" h-[4rem] w-[4rem] rounded-full mix-blend-soft-light object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute -bottom-1 -right-1 animate-bounce-slow">
                    <Sparkles className="h-4 w-4 text-primary-400" />
                  </div>
                  
                </div>
              </motion.div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-110 text-white/60 hover:text-white"
                aria-label="Changer le thème"
              >
                {getThemeIcon()}
              </button>
              <button
                onClick={toggleLanguage}
                className="p-2 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-110 text-white/60 hover:text-white flex items-center gap-1.5"
                aria-label="Changer la langue"
              >
                <span className="text-base">{getLanguageFlag()}</span>
                <span className="text-xs font-medium">{getLanguageLabel()}</span>
              </button>
            </div>
          </div>

          <CardContent className="relative px-8 pb-8">
            {/* TITRE */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-5"
            >
              <h2 className="text-3xl font-bold text-white flex items-center gap-2">
                Bienvenue 
                <motion.span
                  animate={{ rotate: [0, 15, -10, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity as any}}
                >
                  👋
                </motion.span>
              </h2>
              <p className="text-white/50 text-sm">
                Connectez-vous pour accéder à votre espace
              </p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* ERREUR / SUCCÈS */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <Alert variant="destructive" className="border-0 bg-red-500/20 backdrop-blur-sm text-white">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription className="text-sm">{error}</AlertDescription>
                    </Alert>
                  </motion.div>
                )}
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <Alert className="border-0 bg-emerald-500/20 backdrop-blur-sm text-white animate-fadeIn">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <AlertDescription className="text-sm font-medium">
                        Connexion réussie ! Redirection...
                      </AlertDescription>
                    </Alert>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* ============================================================
                  2. TABS
                  ============================================================ */}
              
              <Tabs 
                defaultValue="email" 
                value={activeTab} 
                onValueChange={(value) => setActiveTab(value as 'email' | 'phone')}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-2 bg-white/5 p-1 rounded-2xl border border-white/10">
                  <TabsTrigger 
                    value="email" 
                    className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500 data-[state=active]:text-white rounded-xl transition-all duration-300 text-sm text-white/60"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </TabsTrigger>
                  <TabsTrigger 
                    value="phone" 
                    className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500 data-[state=active]:text-white rounded-xl transition-all duration-300 text-sm text-white/60"
                  >
                    <Smartphone className="h-4 w-4" />
                    Téléphone
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {/* ============================================================
                  1. CHAMP EMAIL / TÉLÉPHONE
                  ============================================================ */}
              
              <div className="space-y-3">
                {activeTab === 'email' ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email" className="text-sm font-medium text-white/80">
                        <AtSign className="h-3.5 w-3.5 inline mr-2" />
                        Adresse email
                      </Label>
                      {email && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <span className={cn(
                            "text-xs font-medium",
                            isEmailValid ? "text-emerald-400" : "text-red-400"
                          )}>
                            {isEmailValid ? (
                              <><CircleCheck className="h-3 w-3 inline mr-1" /> Valide</>
                            ) : (
                              <><XCircle className="h-3 w-3 inline mr-1" /> Invalide</>
                            )}
                          </span>
                        </motion.div>
                      )}
                    </div>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/50 to-purple-500/50 rounded-xl blur opacity-10 group-hover:opacity-40 transition-opacity duration-500" />
                      <div className="relative">
                        <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="exemple@domaine.com"
                          className={cn(
                            "pl-10 py-5 rounded-xl ring-1 border-0 text-white placeholder:text-white/30 focus:ring-indigo-500/50 transition-all duration-300",
                            emailError ? "ring-2 ring-red-500/50" : "",
                            isEmailValid ? "ring-2 ring-emerald-500/50" : ""
                          )}
                          value={email}
                          onChange={handleEmailChange}
                          disabled={isLoading || isSuccess}
                        />
                      </div>
                    </div>
                    {emailError && (
                      <p className="text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {emailError}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium text-white/80">
                        <Smartphone className="h-3.5 w-3.5 inline mr-2" />
                        Numéro de téléphone
                      </Label>
                      {phone && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <span className={cn(
                            "text-xs font-medium",
                            isPhoneValid ? "text-emerald-400" : "text-red-400"
                          )}>
                            {isPhoneValid ? (
                              <><CircleCheck className="h-3 w-3 inline mr-1" /> Valide</>
                            ) : (
                              <><XCircle className="h-3 w-3 inline mr-1" /> Invalide</>
                            )}
                          </span>
                        </motion.div>
                      )}
                    </div>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/50 to-purple-500/50  border-2 blur opacity-0 group-hover:opacity-20 hover:b-2 transition-opacity duration-500" />
                      <div className="relative">
                        <PhoneInput
                          defaultCountry="cm"
                          value={phone}
                          onChange={handlePhoneChange}
                          placeholder="05 55 55 55"
                          inputClassName={cn(
                            "w-full !rounded-r-xl !border-0 !bg-white/5 !text-white !placeholder:text-white/30",
                            "!ml-0.5 !text-base text-justify",
                            "ring-1 focus:!ring-indigo-500/50",
                            phoneError ? "!ring-2 !ring-red-500/50" : "",
                            isPhoneValid ? "!ring-2 !ring-emerald-500/50" : ""
                          )}
                          countrySelectorStyleProps={{
                            buttonClassName: cn(
                              "!rounded-l-xl !border-r-0 !bg-white/5",
                              "border-0 pl-2 pr-1 ring-1",
                              phoneError ? "!ring-2 !ring-red-500/50" : "",
                              isPhoneValid ? "!ring-2 !ring-emerald-500/50" : ""
                            ),
                            dropdownStyleProps: {
                              className: "!rounded-xl !shadow-2xl !bg-gradient-to-r from-indigo-500/50 to-purple-500/50 !border !border-white/10"
                            }
                          }}
                          preferredCountries={['ci', 'fr', 'sn', 'cm', 'tg', 'bj']}
                        />
                      </div>
                    </div>
                    {phoneError && (
                      <p className="text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {phoneError}
                      </p>
                    )}
                  </div>
                )}
              </div>


              {/* ============================================================
                  3. PASSWORD
                  ============================================================ */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-medium text-white/80">
                    <Lock className="h-3.5 w-3.5 inline mr-2" />
                    Mot de passe
                  </Label>
                  <Link 
                    to="/forgot-password" 
                    className="text-xs text-indigo-400 hover:text-indigo-300 hover:underline font-medium transition-colors"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/50 to-purple-500/50 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Entrez votre mot de passe"
                      className="pl-10 pr-12 py-5 rounded-xl border-0 bg-white/5 text-white placeholder:text-white/30 ring-1 focus:ring-indigo-500/50 transition-all duration-300"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={isLoading || isSuccess}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  4. REMEMBER ME
                  ============================================================ */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-white/60 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-0 bg-white/10 text-indigo-500 focus:ring-indigo-500/50 focus:ring-offset-0 cursor-pointer"
                    />
                    {rememberMe && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      >
                        <CheckCircle2 className="h-3 w-3 text-indigo-400" />
                      </motion.div>
                    )}
                  </div>
                  Se souvenir de moi
                </label>
                <div className="flex items-center gap-1 text-xs text-white/30">
                  <ShieldCheck className="h-3 w-3" />
                  Sécurisé
                </div>
              </div>

              {/* ============================================================
                  5. BOUTON PREMIUM
                  ============================================================ */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="pt-1"
              >
                <Button 
                  type="submit" 
                  className="relative w-full py-5 text-base font-semibold rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 overflow-hidden group"
                  disabled={isLoading || isSuccess}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
                  </span>
                  
                  <span className="flex items-center justify-center gap-2 relative z-10">
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Connexion en cours...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 animate-bounce" />
                        Connexion réussie !
                      </>
                    ) : (
                      <>
                        <Rocket className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110" />
                        Se connecter
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-110" />
                      </>
                    )}
                  </span>
                </Button>
              </motion.div>

              {/* ============================================================
                  6. OPTIONS SOCIALES
                  ============================================================ */}
              <div className="relative pt-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-4 py-1 bg-slate-900/50 backdrop-blur-sm text-white/40 rounded-full border border-white/10">
                    Ou continuez avec
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full py-3 rounded-xl border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all duration-300"
                  >
                    <Fingerprint className="h-5 w-5 mr-2" />
                    Biométrique
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full py-3 rounded-xl border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all duration-300"
                  >
                    <Mail className="h-5 w-5 mr-2" />
                    Lien magique
                  </Button>
                </motion.div>
              </div>

              {/* ============================================================
                  7. LIEN INSCRIPTION
                  ============================================================ */}
              <p className="text-center text-sm text-white/40 pt-1">
                Pas encore de compte ?{' '}
                <Link 
                  to="/register" 
                  className="text-indigo-400 hover:text-indigo-300 hover:underline font-semibold transition-colors inline-flex items-center gap-1 group"
                >
                  S'inscrire
                  <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </p>

              {/* ============================================================
                  8. STATS PREMIUM
                  ============================================================ */}
              <div className="flex items-center justify-center gap-6 pt-1 text-xs text-white/20">
                <div className="flex items-center gap-1.5">
                  <Users className="h-3 w-3" />
                  <span>10k+</span>
                </div>
                <div className="w-px h-3 bg-white/10" />
                <div className="flex items-center gap-1.5">
                  <Globe className="h-3 w-3" />
                  <span>150+ pays</span>
                </div>
                <div className="w-px h-3 bg-white/10" />
                <div className="flex items-center gap-1.5">
                  <Award className="h-3 w-3 text-amber-400/50" />
                  <span>4.9★</span>
                </div>
              </div>
            </form>
          </CardContent>

          {/* ============================================================
              PIED DE PAGE
              ============================================================ */}
          <div className="relative px-8 py-3 border-t border-white/5 flex items-center justify-between text-[10px] text-white/20">
            <span className="flex items-center gap-1">
              <Infinity className="h-3 w-3" />
              v3.0.0
            </span>
            <span className="flex items-center gap-1">
              <Sparkle className="h-3 w-3" />
              Propulsé par GDauto
            </span>
          </div>
        </Card>
      </motion.div>

      {/* ============================================================
          STYLES GLOBAUX
          ============================================================ */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-30px) translateX(5px); }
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
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-bounce {
          animation: bounce 0.8s ease-in-out;
        }
        @keyframes bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;