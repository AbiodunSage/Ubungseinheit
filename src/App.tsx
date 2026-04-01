/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  History, 
  TrendingUp, 
  User, 
  Bell, 
  Plus, 
  ArrowRight, 
  History as HistoryIcon,
  Zap,
  Trophy,
  Activity,
  CheckCircle2,
  Timer,
  Info,
  Square,
  ChevronRight,
  Flame,
  Droplets,
  Moon,
  Dumbbell,
  ArrowUpRight,
  X
} from 'lucide-react';

// --- Types ---

type Screen = 'dashboard' | 'history' | 'analysis' | 'profile' | 'active-workout';

// --- Components ---

const TopAppBar = ({ onProfileClick }: { onProfileClick: () => void }) => (
  <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-background/80 backdrop-blur-md">
    <div className="flex items-center gap-3">
      <button 
        onClick={onProfileClick}
        className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/20 active:scale-95 transition-transform"
      >
        <img 
          alt="Profile" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          referrerPolicy="no-referrer"
        />
      </button>
      <span className="text-2xl font-black italic text-primary font-headline uppercase tracking-tighter">KINETIC</span>
    </div>
    <div className="flex items-center gap-4">
      <button className="text-primary hover:bg-surface-container-high transition-colors duration-200 p-2 rounded-full active:scale-95">
        <Bell size={24} />
      </button>
    </div>
  </header>
);

const BottomNavBar = ({ activeScreen, setScreen }: { activeScreen: Screen, setScreen: (s: Screen) => void }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'history', label: 'History', icon: History },
    { id: 'analysis', label: 'Analysis', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  if (activeScreen === 'active-workout') return null;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface-container-low/80 backdrop-blur-xl rounded-t-2xl shadow-[0_-4px_24px_rgba(175,255,209,0.06)]">
      {navItems.map((item) => {
        const isActive = activeScreen === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => setScreen(item.id as Screen)}
            className={`flex flex-col items-center justify-center px-5 py-1 transition-all duration-300 ease-out active:scale-90 ${
              isActive ? 'bg-primary text-on-primary rounded-full' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Icon size={20} className={isActive ? 'fill-current' : ''} />
            <span className="text-[10px] font-medium tracking-wide mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// --- Screens ---

const Dashboard = ({ onStartWorkout }: { onStartWorkout: () => void }) => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error('Failed to fetch stats:', err));
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <p className="text-on-surface-variant text-sm font-medium tracking-widest uppercase mb-1">Welcome back, Alex</p>
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">Ready to <span className="text-primary italic">Push?</span></h1>
      </div>
      <div className="flex gap-3">
        <button className="bg-surface-container-highest text-on-surface px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-surface-bright transition-all active:scale-95">
          <HistoryIcon size={16} />
          Log Previous Workout
        </button>
      </div>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      {/* AI Suggestion */}
      <div className="md:col-span-8 bg-surface-container-low rounded-2xl overflow-hidden relative group min-h-[400px]">
        <div className="absolute inset-0 opacity-40 mix-blend-overlay">
          <img 
            alt="Workout background" 
            className="w-full h-full object-cover grayscale brightness-50" 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 p-8 h-full flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="bg-tertiary/20 text-tertiary px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md">AI Optimization Active</span>
            <div className="text-right">
              <p className="text-on-surface-variant text-xs font-medium uppercase tracking-widest">Recommended Intensity</p>
              <p className="text-primary font-headline font-bold text-2xl tracking-tighter">{stats.intensity}</p>
            </div>
          </div>
          <div>
            <h2 className="text-on-surface-variant text-sm font-medium uppercase tracking-widest mb-2">Today's Protocol</h2>
            <h3 className="text-5xl md:text-6xl font-headline font-black uppercase tracking-tighter leading-none mb-6">
              {stats.protocol.split(' ')[0]}<br/><span className="text-primary-container">{stats.protocol.split(' ')[1]}</span>
            </h3>
            <div className="flex flex-wrap gap-4 mb-8">
              {[
                { label: 'Duration', value: stats.duration, unit: 'MIN' },
                { label: 'Focus', value: stats.focus, unit: '' },
                { label: 'Est. Load', value: stats.load, unit: 'TONS' }
              ].map((stat, i) => (
                <div key={i} className="bg-surface-container/60 backdrop-blur-md p-4 rounded-2xl flex-1 min-w-[120px]">
                  <p className="text-on-surface-variant text-[10px] uppercase font-bold tracking-widest mb-1">{stat.label}</p>
                  <p className="text-on-surface text-xl font-headline font-bold">{stat.value} <span className="text-xs font-body font-normal">{stat.unit}</span></p>
                </div>
              ))}
            </div>
            <button 
              onClick={onStartWorkout}
              className="kinetic-gradient text-on-primary w-full md:w-auto px-10 py-5 rounded-full text-lg font-black uppercase tracking-tight flex items-center justify-center gap-3 active:scale-95 transition-transform shadow-[0_0_30px_rgba(175,255,209,0.3)]"
            >
              Next Step: Warmup
              <ArrowRight size={24} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>

      {/* Personal Bests */}
      <div className="md:col-span-4 flex flex-col gap-6">
        <div className="bg-surface-container rounded-2xl p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Trophy size={20} className="text-primary fill-current" />
              <h3 className="font-headline font-bold uppercase tracking-tight text-lg">Personal Records</h3>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Deadlift Max', value: '185.0', unit: 'KG', progress: 92, color: 'bg-primary' },
                { label: '5K Sprint', value: '19:42', unit: 'MIN', progress: 78, color: 'bg-tertiary' }
              ].map((pr, i) => (
                <div key={i} className="relative">
                  <p className="text-on-surface-variant text-[10px] uppercase font-bold tracking-widest mb-1">{pr.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-headline font-black text-on-surface">{pr.value}</span>
                    <span className="text-on-surface-variant font-bold text-sm">{pr.unit}</span>
                  </div>
                  <div className="mt-2 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${pr.progress}%` }}
                      className={`h-full ${pr.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="mt-6 text-on-surface-variant text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-primary transition-colors">
            View All Records <TrendingUp size={14} />
          </button>
        </div>
        <div className="bg-tertiary text-on-tertiary rounded-2xl p-6 h-32 flex flex-col justify-center">
          <p className="text-[10px] uppercase font-black tracking-widest opacity-70">Recovery Status</p>
          <p className="text-3xl font-headline font-black uppercase italic">Optimal</p>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="md:col-span-12 bg-surface-container-low rounded-2xl p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <h3 className="font-headline font-bold uppercase tracking-tight text-2xl">Activity <span className="text-on-surface-variant font-normal">History</span></h3>
          <div className="flex gap-2">
            <span className="px-4 py-1.5 bg-surface-container-high rounded-full text-xs font-bold text-primary">Week</span>
            <span className="px-4 py-1.5 rounded-full text-xs font-bold text-on-surface-variant">Month</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-3 h-48 items-end">
          {[40, 70, 95, 60, 85, 30, 0].map((height, i) => (
            <div key={i} className="flex flex-col items-center gap-3 group h-full justify-end">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                className={`w-full rounded-t-xl transition-all ${
                  height > 90 ? 'bg-primary shadow-[0_0_15px_rgba(175,255,209,0.3)]' : 'bg-surface-container-highest group-hover:bg-primary/20'
                }`}
              />
              <span className={`text-[10px] font-bold ${height > 90 ? 'text-primary' : 'text-on-surface-variant'}`}>
                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
  );
};

const Analysis = () => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="space-y-8"
  >
    <section>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high mb-4">
        <Zap size={14} className="text-primary fill-current" />
        <span className="text-xs font-bold uppercase tracking-widest text-primary font-headline">AI RECOMMENDATIONS</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight mb-4 tracking-tight">Optimizing your <span className="text-primary italic">Kinetic Flow</span></h2>
      <p className="text-on-surface-variant text-lg max-w-2xl">Based on your last 14 days of explosive movement and recovery cycles, we've calibrated your next session for peak hypertrophy.</p>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <div className="md:col-span-7 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-2xl font-headline font-bold mb-1">Increase Squat Duration</h3>
              <p className="text-on-surface-variant text-sm italic">+12s Time Under Tension recommended</p>
            </div>
            <div className="bg-primary/10 p-3 rounded-lg">
              <Dumbbell size={32} className="text-primary" />
            </div>
          </div>
          <div className="h-40 flex items-end gap-2 mb-8">
            {[30, 45, 40, 60, 55, 75, 90].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t-sm transition-all ${i >= 5 ? 'bg-primary' : 'bg-surface-container-high'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 mt-4">
          <button className="kinetic-gradient text-on-primary font-bold px-6 py-3 rounded-full text-sm active:scale-95 transition-transform flex items-center gap-2">
            Apply Change
            <TrendingUp size={16} />
          </button>
          <button className="text-on-surface-variant hover:text-on-surface text-sm font-medium transition-colors">Dismiss</button>
        </div>
      </div>

      <div className="md:col-span-5 bg-surface-container rounded-xl p-8 flex flex-col">
        <div className="mb-6">
          <span className="px-2 py-1 rounded bg-error/10 text-error text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">Milestone Reached</span>
          <h3 className="text-2xl font-headline font-bold mb-2 leading-tight">Remove Assisted Pull-ups</h3>
          <p className="text-on-surface-variant text-sm">Your power-to-weight ratio has improved by 18%. It's time to switch to bodyweight reps.</p>
        </div>
        <div className="flex-1 flex items-center justify-center my-4">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle className="text-surface-container-highest" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8" />
              <circle className="text-tertiary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" stroke-dashoffset="36.4" strokeWidth="8" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-headline font-bold text-on-surface">90%</span>
              <span className="text-[8px] uppercase tracking-tighter text-on-surface-variant">STRENGTH CAP</span>
            </div>
          </div>
        </div>
        <button className="w-full py-4 rounded-xl bg-surface-container-highest text-on-surface font-bold hover:bg-surface-bright transition-colors active:scale-95 duration-200">
          Update Program
        </button>
      </div>
    </div>
  </motion.div>
);

const HistoryScreen = () => {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/history')
      .then(res => res.json())
      .then(data => setHistory(data))
      .catch(err => console.error('Failed to fetch history:', err));
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-8"
    >
      <section>
        <h1 className="font-headline text-5xl font-bold tracking-tighter uppercase mb-2">History</h1>
        <p className="text-on-surface-variant font-medium">Your metabolic journey, cataloged.</p>
      </section>

      <section className="flex flex-wrap gap-3">
        {['All Workouts', 'Strength', 'Cardio', 'HIIT', 'Recovery'].map((filter, i) => (
          <button key={i} className={`px-5 py-2 rounded-full text-sm font-bold transition-all active:scale-95 ${i === 0 ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface hover:bg-surface-bright'}`}>
            {filter}
          </button>
        ))}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {history.length > 0 && (
          <div className="md:col-span-8 group relative overflow-hidden rounded-3xl bg-surface-container p-8 flex flex-col justify-between min-h-[320px] active:scale-[0.98] transition-transform duration-300">
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
              <img 
                alt="Workout focus" 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10 flex justify-between items-start">
              <div>
                {history[0].isPB && <span className="bg-primary text-on-primary text-[10px] font-black uppercase px-2 py-1 rounded mb-4 inline-block tracking-widest">Personal Best</span>}
                <h2 className="font-headline text-4xl font-bold uppercase leading-none mb-1">{history[0].title}</h2>
                <p className="text-tertiary font-medium">{history[0].date}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-headline font-black text-primary italic">{history[0].duration.split(' ')[0]}<span className="text-lg not-italic ml-1">min</span></div>
              </div>
            </div>
            <div className="relative z-10 flex items-end justify-between">
              <div className="flex gap-6">
                <div>
                  <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Intensity</p>
                  <p className="text-xl font-bold text-on-surface">{history[0].intensity}</p>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Volume</p>
                  <p className="text-xl font-bold text-on-surface">{history[0].volume}</p>
                </div>
              </div>
              <button className="w-12 h-12 rounded-full kinetic-gradient flex items-center justify-center text-on-primary shadow-lg shadow-primary/20">
                <ArrowRight size={24} />
              </button>
            </div>
          </div>
        )}

        <div className="md:col-span-4 rounded-3xl bg-surface-container-high p-8 flex flex-col justify-center items-center text-center border-2 border-primary/5">
          <div className="w-20 h-20 rounded-full bg-surface-container-lowest flex items-center justify-center mb-4">
            <Activity size={40} className="text-primary" />
          </div>
          <h3 className="font-headline text-2xl font-bold uppercase mb-2 leading-tight">Weekly Summary</h3>
          <p className="text-on-surface-variant text-sm mb-6 px-4">You've completed 5 sessions this week. Keep the momentum.</p>
          <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden mb-2">
            <div className="h-full bg-primary w-[80%]" />
          </div>
          <p className="text-[10px] font-black text-primary uppercase tracking-widest">80% of Goal Reached</p>
        </div>

        <div className="md:col-span-12 space-y-4">
          {history.slice(1).map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-3xl bg-surface-container-low hover:bg-surface-container transition-colors group">
              <div className="flex items-center gap-6 mb-4 md:mb-0">
                <div className={`w-14 h-14 rounded-2xl bg-surface-container-highest flex items-center justify-center ${item.color || 'text-primary'}`}>
                  {item.type === 'Strength' ? <Dumbbell size={32} /> : <Activity size={32} />}
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{item.date}</p>
                  <h3 className="font-headline text-xl font-bold uppercase">{item.title}</h3>
                </div>
              </div>
              <div className="flex items-center gap-12">
                <div className="text-center md:text-left">
                  <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Duration</p>
                  <p className="font-bold">{item.duration}</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Performance</p>
                  <p className={`font-bold ${item.color || 'text-primary'}`}>{item.intensity}</p>
                </div>
                <ChevronRight size={24} className="text-on-surface-variant group-hover:text-primary transition-colors hidden md:block" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ActiveWorkout = ({ onFinish }: { onFinish: () => void }) => {
  const [time, setTime] = useState(0);
  const [sets, setSets] = useState([
    { id: 1, weight: 185, reps: 12, intensity: 95, completed: true },
    { id: 2, weight: 185, reps: 10, intensity: 92, completed: true },
    { id: 3, weight: 185, reps: 0, intensity: 0, completed: false },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setTime(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="pt-10 pb-40"
    >
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button onClick={onFinish} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-primary active:scale-95 transition-transform">
            <X size={20} />
          </button>
          <span className="text-xl font-headline font-bold tracking-tight text-primary">Metabolic active</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-on-tertiary bg-tertiary/20 px-3 py-1 rounded-full">STRENGTH FOCUS</span>
        </div>
      </header>

      <section className="mb-12 text-center mt-12">
        <div className="flex flex-col items-center">
          <span className="text-on-surface-variant font-headline uppercase tracking-widest text-sm mb-1">Time Elapsed</span>
          <div className="font-headline font-extrabold text-7xl md:text-8xl tracking-tighter text-on-surface leading-none timer-glow">
            {formatTime(time)}<span className="text-primary animate-pulse">.</span>
          </div>
        </div>
        <div className="mt-8 relative inline-block w-full">
          <div className="absolute -inset-1 kinetic-gradient opacity-20 blur-xl rounded-xl" />
          <div className="relative bg-surface-container-low rounded-xl p-5 flex items-start gap-4 border-l-4 border-primary">
            <Zap size={24} className="text-primary fill-current" />
            <div className="text-left">
              <p className="text-primary font-headline font-bold uppercase text-xs tracking-widest mb-1">Performance Insight</p>
              <p className="text-on-surface text-lg leading-snug">Slow down your tempo for better muscle engagement. Focus on a 3-second eccentric phase.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="font-headline font-extrabold text-3xl text-on-surface uppercase leading-none">Barbell Squats</h2>
            <span className="text-tertiary font-medium text-sm">Compound • Quadriceps</span>
          </div>
          <div className="text-right">
            <p className="text-on-surface-variant text-xs uppercase tracking-widest">History</p>
            <p className="text-on-surface font-headline font-bold">PB: 225 lbs</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container rounded-xl p-6 flex flex-col justify-between aspect-square">
            <span className="text-on-surface-variant uppercase text-[10px] tracking-widest font-bold">Current Set</span>
            <div>
              <span className="font-headline text-5xl font-black text-on-surface">03</span>
              <span className="text-on-surface-variant text-xl">/ 05</span>
            </div>
          </div>
          <div className="bg-surface-container-high rounded-xl p-6 flex flex-col justify-between aspect-square">
            <div className="flex justify-between items-start">
              <span className="text-on-surface-variant uppercase text-[10px] tracking-widest font-bold">Weight</span>
              <TrendingUp size={20} className="text-tertiary" />
            </div>
            <div>
              <span className="font-headline text-5xl font-black text-on-surface">185</span>
              <span className="text-on-surface-variant font-medium text-sm uppercase ml-1">lbs</span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3 mb-12">
        <h3 className="font-headline font-bold text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 px-2">Workout Log</h3>
        {sets.map((set) => (
          <div key={set.id} className={`flex items-center justify-between p-5 rounded-xl ${set.completed ? 'bg-surface-container-low' : 'bg-surface-container-high ring-2 ring-primary/30'}`}>
            <div className="flex items-center gap-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${set.completed ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-primary border border-primary/20'}`}>
                {set.completed ? <CheckCircle2 size={16} /> : <span className="text-xs font-black">{set.id.toString().padStart(2, '0')}</span>}
              </div>
              <div>
                <p className="font-headline font-bold text-on-surface">Set {set.id}</p>
                {set.completed ? (
                  <p className="text-on-surface-variant text-xs">{set.weight} lbs × {set.reps} reps</p>
                ) : (
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">Active Now</p>
                )}
              </div>
            </div>
            {set.completed ? (
              <span className="text-tertiary font-bold font-headline">{set.intensity}% Intensity</span>
            ) : (
              <div className="flex items-center gap-2">
                <div className="bg-surface-container-lowest px-4 py-2 rounded-lg text-center">
                  <span className="font-headline font-bold text-xl block leading-none">0</span>
                  <span className="text-[8px] uppercase text-on-surface-variant">Reps</span>
                </div>
                <button className="w-10 h-10 kinetic-gradient rounded-lg flex items-center justify-center text-on-primary active:scale-90 transition-transform">
                  <Plus size={20} strokeWidth={3} />
                </button>
              </div>
            )}
          </div>
        ))}
      </section>

      <div className="fixed bottom-24 left-0 w-full flex justify-center px-6 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-4 bg-surface-container-high/80 backdrop-blur-xl p-2 rounded-full shadow-2xl border border-white/5">
          <button onClick={onFinish} className="w-14 h-14 rounded-full bg-error text-on-error flex items-center justify-center active:scale-90 transition-transform">
            <Square size={24} fill="currentColor" />
          </button>
          <button className="px-8 h-14 rounded-full kinetic-gradient text-on-primary font-headline font-black text-lg flex items-center gap-2 active:scale-95 transition-transform shadow-[0_0_20px_rgba(175,255,209,0.3)]">
            LOG SET <ArrowRight size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (screen) {
      case 'dashboard': return <Dashboard onStartWorkout={() => setScreen('active-workout')} />;
      case 'history': return <HistoryScreen />;
      case 'analysis': return <Analysis />;
      case 'active-workout': return <ActiveWorkout onFinish={() => setScreen('dashboard')} />;
      default: return <Dashboard onStartWorkout={() => setScreen('active-workout')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary selection:text-on-primary">
      {screen !== 'active-workout' && <TopAppBar onProfileClick={() => {}} />}
      
      <main className={`max-w-5xl mx-auto px-6 ${screen === 'active-workout' ? '' : 'pt-20 pb-32'}`}>
        <AnimatePresence mode="wait">
          {renderScreen()}
        </AnimatePresence>
      </main>

      <BottomNavBar activeScreen={screen} setScreen={setScreen} />

      {screen === 'dashboard' && (
        <button className="fixed bottom-24 right-6 kinetic-gradient p-4 rounded-2xl text-on-primary shadow-xl z-40 active:scale-90 transition-transform">
          <Plus size={32} strokeWidth={3} />
        </button>
      )}
    </div>
  );
}
