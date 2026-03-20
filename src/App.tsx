/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Target, 
  Zap, 
  BarChart3, 
  Users, 
  Settings, 
  Play, 
  Trophy, 
  Clock, 
  ChevronRight,
  LogOut,
  Bell,
  Search,
  BookOpen,
  Moon,
  Sun,
  Activity,
  Flame,
  Sparkles,
  Eye,
  EyeOff,
  MessageSquare,
  Box,
  RotateCcw,
  Plus,
  ArrowLeft,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

// --- Types ---
type View = 'login' | 'dashboard' | 'atencion' | 'memoria' | 'velocidad' | 'flexibilidad' | 'resolucion';

// --- Components ---

const Switch = ({ label, checked, onChange, isDarkMode }: { label: string, checked: boolean, onChange: (v: boolean) => void, isDarkMode: boolean }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <div className="relative">
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <div className={`w-12 h-6 rounded-full transition-colors ${checked ? (isDarkMode ? 'bg-dark-primary' : 'bg-primary-blue') : (isDarkMode ? 'bg-slate-800' : 'bg-slate-200')}`}></div>
      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
    </div>
    <span className={`text-sm font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{label}</span>
  </label>
);

const Button = ({ children, onClick, variant = 'primary', className = '', isDarkMode }: { children: React.ReactNode, onClick?: () => void, variant?: 'primary' | 'secondary' | 'outline' | 'ghost', className?: string, isDarkMode: boolean }) => {
  const base = "px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2";
  const variants = {
    primary: isDarkMode ? "bg-dark-primary text-white hover:bg-dark-primary/90 shadow-lg shadow-dark-primary/20" : "bg-primary-blue text-white hover:bg-primary-blue/90 shadow-lg shadow-primary-blue/20",
    secondary: isDarkMode ? "bg-dark-secondary text-white hover:bg-dark-secondary/90" : "bg-light-blue text-white hover:bg-light-blue/90",
    outline: isDarkMode ? "border-2 border-slate-700 text-dark-text hover:bg-slate-800" : "border-2 border-slate-200 text-charcoal hover:bg-slate-50",
    ghost: isDarkMode ? "text-slate-400 hover:text-dark-text hover:bg-slate-800" : "text-slate-500 hover:text-charcoal hover:bg-slate-50"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick} 
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

const Input = ({ label, type = 'text', placeholder, isDarkMode, icon: Icon, onIconClick }: { label: string, type?: string, placeholder?: string, isDarkMode: boolean, icon?: any, onIconClick?: () => void }) => (
  <div className="space-y-1.5 w-full">
    <label className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{label}</label>
    <div className="relative">
      <input 
        type={type} 
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl text-sm transition-all border-2 ${
          isDarkMode 
            ? 'bg-slate-800 border-slate-700 text-dark-text focus:border-dark-primary focus:ring-0' 
            : 'bg-white border-slate-100 text-charcoal focus:border-primary-blue focus:ring-0'
        }`}
      />
      {Icon && (
        <button 
          onClick={onIconClick}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <Icon size={18} />
        </button>
      )}
    </div>
  </div>
);

const NavItem = ({ icon: Icon, label, active, onClick, isDarkMode }: { icon: any, label: string, active?: boolean, onClick: () => void, isDarkMode: boolean }) => (
  <button
    onClick={onClick}
    className={`relative group flex flex-col items-center gap-1 py-2 px-4 transition-all duration-300 ${
      active 
        ? (isDarkMode ? 'text-dark-primary' : 'text-primary-blue')
        : (isDarkMode ? 'text-slate-500 hover:text-dark-text' : 'text-slate-400 hover:text-charcoal')
    }`}
  >
    <Icon size={24} strokeWidth={active ? 2.5 : 2} />
    <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    {active && (
      <motion.div 
        layoutId="nav-indicator"
        className={`absolute -bottom-1 w-1 h-1 rounded-full ${isDarkMode ? 'bg-dark-primary' : 'bg-primary-blue'}`}
      />
    )}
  </button>
);

const ModuleCard = ({ title, desc, icon: Icon, color, onClick, isDarkMode, progress = 0 }: { title: string, desc: string, icon: any, color: string, onClick: () => void, isDarkMode: boolean, progress?: number }) => (
  <motion.div 
    whileHover={{ y: -8, scale: 1.02 }}
    onClick={onClick}
    className={`p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all duration-500 group ${
      isDarkMode ? 'bg-dark-surface border-slate-800 hover:border-dark-primary/50' : 'bg-white border-slate-50 hover:border-primary-blue/30'
    } shadow-xl hover:shadow-2xl flex flex-col h-full`}
  >
    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:rotate-6 shadow-lg" style={{ backgroundColor: `${color}15`, color: color }}>
      <Icon size={32} strokeWidth={2.5} />
    </div>
    <h4 className={`text-xl font-display font-bold mb-2 ${isDarkMode ? 'text-dark-text' : 'text-charcoal'}`}>{title}</h4>
    <p className={`text-sm leading-relaxed mb-6 flex-grow ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{desc}</p>
    
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
        <span className={isDarkMode ? 'text-slate-500' : 'text-slate-400'}>Progreso</span>
        <span style={{ color: color }}>{progress}%</span>
      </div>
      <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
    <Button isDarkMode={isDarkMode} variant="ghost" className="mt-6 w-full justify-between px-4">
      Entrenar <ChevronRight size={16} />
    </Button>
  </motion.div>
);

const ProgressChart = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const data = [
    { name: 'Lun', score: 400 },
    { name: 'Mar', score: 300 },
    { name: 'Mie', score: 600 },
    { name: 'Jue', score: 800 },
    { name: 'Vie', score: 500 },
    { name: 'Sab', score: 900 },
    { name: 'Dom', score: 700 },
  ];

  return (
    <div className={`p-8 rounded-[3rem] border h-[400px] ${isDarkMode ? 'bg-dark-surface border-slate-800' : 'bg-white border-slate-100'} shadow-2xl`}>
      <h3 className="text-xl font-display font-bold mb-8">Mi desempeño semanal</h3>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1E5AA8" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#1E5AA8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#1e293b' : '#f1f5f9'} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
          <YAxis hide />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: isDarkMode ? '#111827' : '#fff', 
              border: 'none', 
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }} 
          />
          <Area type="monotone" dataKey="score" stroke="#1E5AA8" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('login');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogin = () => setView('dashboard');
  const handleLogout = () => setView('login');

  const [timedMode, setTimedMode] = useState(false);

  // --- Views ---

  const LoginView = () => (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] bg-primary-blue/10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] bg-light-blue/10"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full max-w-md p-10 rounded-[3rem] border-2 shadow-2xl relative z-10 transition-colors duration-500 ${
          isDarkMode ? 'bg-dark-surface border-slate-800' : 'bg-white border-slate-50'
        }`}
      >
        <div className="flex flex-col items-center mb-10">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-4 shadow-xl ${isDarkMode ? 'bg-dark-primary' : 'bg-dark-blue'}`}>
            <Brain size={36} strokeWidth={2.5} />
          </div>
          <h1 className={`text-3xl font-display font-bold tracking-tighter ${isDarkMode ? 'text-dark-text' : 'text-dark-blue'}`}>NEUROPLAY</h1>
          <p className={`text-xs font-black uppercase tracking-[0.3em] ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Gimnasio Cognitivo</p>
        </div>

        <div className="space-y-6">
          <Input label="Correo electrónico" placeholder="ejemplo@correo.com" isDarkMode={isDarkMode} />
          <Input 
            label="Contraseña" 
            type={showPassword ? 'text' : 'password'} 
            placeholder="••••••••" 
            isDarkMode={isDarkMode} 
            icon={showPassword ? EyeOff : Eye}
            onIconClick={() => setShowPassword(!showPassword)}
          />

          <div className="flex justify-end">
            <button className={`text-xs font-bold hover:underline ${isDarkMode ? 'text-dark-primary' : 'text-primary-blue'}`}>
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <Button onClick={handleLogin} className="w-full py-4 text-base" isDarkMode={isDarkMode}>
            Iniciar sesión
          </Button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className={`w-full border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}></div></div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold"><span className={`px-4 ${isDarkMode ? 'bg-dark-surface text-slate-600' : 'bg-white text-slate-400'}`}>O</span></div>
          </div>

          <button className={`w-full py-3 text-sm font-bold hover:underline ${isDarkMode ? 'text-dark-text' : 'text-charcoal'}`}>
            Registrarse
          </button>

          <div className="flex justify-center gap-8 pt-4">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="radio" name="role" className="hidden" defaultChecked />
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                <div className={`w-2 h-2 rounded-full bg-primary-blue scale-0 transition-transform group-hover:scale-100`}></div>
              </div>
              <span className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Estudiante</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="radio" name="role" className="hidden" />
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                <div className={`w-2 h-2 rounded-full bg-primary-blue scale-0 transition-transform group-hover:scale-100`}></div>
              </div>
              <span className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Docente</span>
            </label>
          </div>
        </div>
      </motion.div>

      {/* Theme Toggle in Login */}
      <button 
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="fixed bottom-8 left-8 p-4 rounded-2xl bg-white dark:bg-dark-surface shadow-xl border border-slate-100 dark:border-slate-800"
      >
        {isDarkMode ? <Sun size={24} className="text-motivation-orange" /> : <Moon size={24} className="text-slate-400" />}
      </button>
    </div>
  );

  const DashboardView = () => (
    <div className="min-h-screen">
      <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b h-20 flex items-center justify-between px-8 transition-colors duration-500 ${isDarkMode ? 'bg-dark-bg/80 border-slate-800' : 'bg-white/80 border-slate-100'}`}>
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg ${isDarkMode ? 'bg-dark-primary' : 'bg-dark-blue'}`}>
              <Brain size={24} strokeWidth={2.5} />
            </div>
            <h1 className={`text-2xl font-display font-bold tracking-tighter ${isDarkMode ? 'text-dark-text' : 'text-dark-blue'}`}>NeuroPlay</h1>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            <NavItem icon={BarChart3} label="Inicio" active isDarkMode={isDarkMode} onClick={() => {}} />
            <div className="relative group">
              <NavItem icon={BookOpen} label="Módulos" isDarkMode={isDarkMode} onClick={() => {}} />
              <div className={`absolute top-full left-0 w-48 py-2 rounded-2xl shadow-2xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ${isDarkMode ? 'bg-dark-surface border-slate-800' : 'bg-white border-slate-100'}`}>
                {['Atención', 'Memoria', 'Velocidad', 'Flexibilidad', 'Resolución'].map(m => (
                  <button key={m} onClick={() => setView(m.toLowerCase().replace('ó', 'o') as View)} className={`w-full text-left px-4 py-2 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <NavItem icon={Activity} label="Mi progreso" isDarkMode={isDarkMode} onClick={() => {}} />
            <NavItem icon={Settings} label="Configuración" isDarkMode={isDarkMode} onClick={() => {}} />
            <NavItem icon={LogOut} label="Cerrar sesión" isDarkMode={isDarkMode} onClick={handleLogout} />
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Bell size={20} className={isDarkMode ? 'text-slate-400' : 'text-slate-500'} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-alert-red rounded-full border-2 border-white dark:border-dark-bg"></span>
          </button>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {isDarkMode ? <Sun size={20} className="text-motivation-orange" /> : <Moon size={20} className="text-slate-400" />}
          </button>
          <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-white dark:border-slate-700 shadow-md">
            <img src="https://picsum.photos/seed/avatar/100/100" alt="Profile" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              Bienvenido al <br />
              <span className={isDarkMode ? 'text-dark-primary' : 'text-primary-blue'}>Gimnasio Cognitivo!</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto mb-10 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Explora actividades diseñadas para estimular y mejorar diversas habilidades cognitivas.
            </p>
            <div className="flex justify-center gap-4">
              <Button isDarkMode={isDarkMode} className="px-10 py-4 text-lg">
                Ver actividades
              </Button>
            </div>
          </motion.div>
        </section>

        {/* AI Recommendation & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className={`lg:col-span-2 p-8 rounded-[3rem] border-2 relative overflow-hidden ${isDarkMode ? 'bg-dark-surface border-slate-800' : 'bg-white border-slate-50'} shadow-2xl`}
          >
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                <Sparkles size={40} />
              </div>
              <div className="flex-grow">
                <h4 className="text-xs font-black uppercase tracking-widest text-primary-blue mb-1">Recomendación IA</h4>
                <p className={`text-xl font-display font-bold mb-4 ${isDarkMode ? 'text-dark-text' : 'text-charcoal'}`}>
                  "Hoy sería ideal reforzar tu velocidad de procesamiento"
                </p>
                <Button isDarkMode={isDarkMode} variant="secondary" onClick={() => setView('velocidad')}>
                  Ir a la actividad
                </Button>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary-blue/5 rounded-full blur-3xl"></div>
          </motion.div>

          <div className={`p-8 rounded-[3rem] border-2 ${isDarkMode ? 'bg-dark-surface border-slate-800' : 'bg-white border-slate-50'} shadow-2xl`}>
            <h4 className="text-xs font-black uppercase tracking-widest text-success-green mb-6">Logros Recientes</h4>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-success-green/10 flex items-center justify-center text-success-green">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-sm font-bold">¡Has mejorado un 20% en memoria!</p>
                <p className={`text-[10px] ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Hace 2 horas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Charts */}
        <div className="mb-16">
          <ProgressChart isDarkMode={isDarkMode} />
        </div>

        {/* Module Grid */}
        <section>
          <h3 className="text-3xl font-display font-bold mb-12 text-center">Competencias a ejercitar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ModuleCard 
              title="Memoria" 
              desc="Juegos para fortalecer la capacidad de retención." 
              icon={Brain} 
              color="#1E5AA8" 
              progress={65}
              isDarkMode={isDarkMode}
              onClick={() => setView('memoria')}
            />
            <ModuleCard 
              title="Atención" 
              desc="Ejercicios para mejorar la concentración y el enfoque." 
              icon={Target} 
              color="#22C55E" 
              progress={42}
              isDarkMode={isDarkMode}
              onClick={() => setView('atencion')}
            />
            <ModuleCard 
              title="Velocidad" 
              desc="Mejorar la agilidad mental y la rapidez en la toma de decisiones." 
              icon={Clock} 
              color="#EF4444" 
              progress={88}
              isDarkMode={isDarkMode}
              onClick={() => setView('velocidad')}
            />
            <ModuleCard 
              title="Flexibilidad" 
              desc="Juegos dirigidos a promover la adaptabilidad y capacidad de cambio." 
              icon={RotateCcw} 
              color="#5FA8FF" 
              progress={30}
              isDarkMode={isDarkMode}
              onClick={() => setView('flexibilidad')}
            />
            <ModuleCard 
              title="Resolución" 
              desc="Juegos enfocados en fortalecer el razonamiento lógico." 
              icon={Settings} 
              color="#F59E0B" 
              progress={55}
              isDarkMode={isDarkMode}
              onClick={() => setView('resolucion')}
            />
            <ModuleCard 
              title="Visoespacial" 
              desc="Tareas para desarrollar la percepción espacial." 
              icon={Box} 
              color="#14B8A6" 
              progress={20}
              isDarkMode={isDarkMode}
              onClick={() => {}}
            />
          </div>
        </section>
      </main>
    </div>
  );

  const ModuleView = ({ title, desc, icon: Icon, color, activities, extraControls, subMenu }: { title: string, desc: string, icon: any, color: string, activities: any[], extraControls?: React.ReactNode, subMenu?: string[], key?: string }) => (
    <div className="min-h-screen">
      <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b h-20 flex items-center justify-between px-8 transition-colors duration-500 ${isDarkMode ? 'bg-dark-bg/80 border-slate-800' : 'bg-white/80 border-slate-100'}`}>
        <div className="flex items-center gap-4">
          <button onClick={() => setView('dashboard')} className={`p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: color }}>
              <Icon size={18} />
            </div>
            <h1 className={`text-xl font-display font-bold ${isDarkMode ? 'text-dark-text' : 'text-dark-blue'}`}>{title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <NavItem icon={BarChart3} label="Inicio" isDarkMode={isDarkMode} onClick={() => setView('dashboard')} />
          <NavItem icon={Info} label="Sobre nosotros" isDarkMode={isDarkMode} onClick={() => {}} />
        </div>
      </header>

      <main className="pt-32 pb-20 px-8 max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-32 h-32 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl" style={{ backgroundColor: `${color}15`, color: color }}>
            <Icon size={64} strokeWidth={2.5} />
          </div>
          <h2 className="text-5xl font-display font-bold mb-4">{title}</h2>
          <p className={`text-lg max-w-xl mx-auto mb-12 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{desc}</p>
          
          {subMenu && (
            <div className="flex justify-center gap-4 mb-12">
              {subMenu.map(item => (
                <button key={item} className={`px-6 py-2 rounded-full text-xs font-bold border-2 transition-all ${isDarkMode ? 'border-slate-800 text-slate-500 hover:border-dark-primary hover:text-dark-text' : 'border-slate-100 text-slate-400 hover:border-primary-blue hover:text-charcoal'}`}>
                  {item}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap justify-center items-center gap-6 mb-20">
            {title === 'Velocidad de Procesamiento' ? (
              <Button isDarkMode={isDarkMode} className="px-8 py-4">Empezar</Button>
            ) : title === 'Resolución de Problemas' ? (
              <Button isDarkMode={isDarkMode} className="px-8 py-4">Elegir reto</Button>
            ) : (
              <Button isDarkMode={isDarkMode} className="px-8 py-4">Iniciar Entrenamiento</Button>
            )}

            {title === 'Memoria' && <Button isDarkMode={isDarkMode} variant="secondary" className="px-8 py-4"><Zap size={18} /> Modo desafío</Button>}
            {title === 'Velocidad de Procesamiento' && <Button isDarkMode={isDarkMode} variant="outline" className="px-8 py-4"><Plus size={18} /> Aumentar dificultad</Button>}
            {title === 'Flexibilidad Cognitiva' && <Button isDarkMode={isDarkMode} variant="outline" className="px-8 py-4"><MessageSquare size={18} /> Reflexionar</Button>}
            {title === 'Resolución de Problemas' && <Button isDarkMode={isDarkMode} variant="outline" className="px-8 py-4">Justificar solución</Button>}
            
            <Button isDarkMode={isDarkMode} variant="outline" className="px-8 py-4"><RotateCcw size={18} /> Repetir actividad</Button>
            
            {extraControls}
          </div>

          {/* Metrics Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {[
              { label: 'Tiempo', value: '00:42', icon: Clock },
              { label: 'Aciertos', value: '12', icon: Target },
              { label: 'Errores', value: '2', icon: Activity },
              { label: 'Nivel', value: '4', icon: Trophy }
            ].map((m, i) => (
              <div key={i} className={`p-6 rounded-3xl border ${isDarkMode ? 'bg-dark-surface border-slate-800' : 'bg-white border-slate-50'} shadow-lg`}>
                <m.icon size={20} className="mx-auto mb-2 opacity-50" />
                <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{m.label}</p>
                <p className="text-xl font-display font-bold">{m.value}</p>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-display font-bold mb-10 text-left">Actividades</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activities.map((act, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className={`p-8 rounded-[2rem] border-2 text-left transition-all duration-300 ${
                  isDarkMode ? 'bg-dark-surface border-slate-800' : 'bg-white border-slate-50'
                } shadow-lg hover:shadow-xl`}
              >
                <h4 className="text-lg font-bold mb-2">{act.name}</h4>
                <p className={`text-sm mb-6 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{act.desc}</p>
                <Button isDarkMode={isDarkMode} variant="ghost" className="w-full justify-between px-4">
                  {title === 'Flexibilidad Cognitiva' || title === 'Memoria' ? 'Jugar' : 'Entrenar'} <ChevronRight size={16} />
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );

  return (
    <AnimatePresence mode="wait">
      {view === 'login' && <LoginView key="login" />}
      {view === 'dashboard' && <DashboardView key="dashboard" />}
      {view === 'atencion' && (
        <ModuleView 
          key="atencion"
          title="Atención"
          desc="Ejercicios interactivos para mejorar la concentración y reducir la distracción."
          icon={Target}
          color="#22C55E"
          subMenu={['Sostenida', 'Selectiva', 'Alternante']}
          activities={[
            { name: 'Enfocarse en el trabajo', desc: 'Mantener la atención en tareas laborales importantes.' },
            { name: 'Estudiar con eficacia', desc: 'Mejorar la atención durante las sesiones de estudio.' },
            { name: 'Conducir con seguridad', desc: 'Incrementar la concentración al manejar.' }
          ]}
        />
      )}
      {view === 'memoria' && (
        <ModuleView 
          key="memoria"
          title="Memoria"
          desc="Juegos diseñados para reforzar la memoria y mejorar el recuerdo."
          icon={Brain}
          color="#1E5AA8"
          activities={[
            { name: 'Recordar nombres', desc: 'Mejorar la retención de nombres y caras.' },
            { name: 'Aprender conceptos', desc: 'Facilitar el recuerdo de nuevos temas.' },
            { name: 'Fortalecer la memoria', desc: 'Aumentar la capacidad de memorización.' }
          ]}
        />
      )}
      {view === 'velocidad' && (
        <ModuleView 
          key="velocidad"
          title="Velocidad de Procesamiento"
          desc="Juegos diseñados para estimular el pensamiento rápido y la agilidad mental."
          icon={Clock}
          color="#EF4444"
          extraControls={<Switch label="Modo cronometrado" checked={timedMode} onChange={setTimedMode} isDarkMode={isDarkMode} />}
          activities={[
            { name: 'Resolver problemas', desc: 'Mejorar la rapidez en la resolución de problemas.' },
            { name: 'Tomar decisiones', desc: 'Incrementar la velocidad al elegir opciones.' },
            { name: 'Reaccionar rápidamente', desc: 'Potenciar la capacidad de respuesta.' }
          ]}
        />
      )}
      {view === 'flexibilidad' && (
        <ModuleView 
          key="flexibilidad"
          title="Flexibilidad Cognitiva"
          desc="Juegos dirigidos a promover la adaptabilidad y capacidad de cambio."
          icon={RotateCcw}
          color="#5FA8FF"
          activities={[
            { name: 'Resolver conflictos', desc: 'Desarrollar estrategias para conflictos.' },
            { name: 'Cambiar de tareas', desc: 'Facilitar la transición eficiente entre tareas.' },
            { name: 'Adaptarse a lo nuevo', desc: 'Mejorar el manejo de cambios inesperados.' }
          ]}
        />
      )}
      {view === 'resolucion' && (
        <ModuleView 
          key="resolucion"
          title="Resolución de Problemas"
          desc="Juegos enfocados en fortalecer el razonamiento lógico y la toma de decisiones."
          icon={Settings}
          color="#F59E0B"
          activities={[
            { name: 'Análisis de situaciones', desc: 'Evaluar problemas y buscar soluciones.' },
            { name: 'Pensamiento crítico', desc: 'Mejorar la capacidad de evaluar opciones.' },
            { name: 'Tomar decisiones', desc: 'Entrenar la selección de acciones efectivas.' }
          ]}
        />
      )}
    </AnimatePresence>
  );
}
