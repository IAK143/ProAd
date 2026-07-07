import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, ChevronRight, Droplets, Book, Dumbbell, AlertTriangle, Crown, Sparkles, X } from 'lucide-react';

const habitsList = [
  { id: 'water', name: 'Drink Water', icon: Droplets, color: 'bg-blue-100 text-blue-600' },
  { id: 'read', name: 'Read 10 Pages', icon: Book, color: 'bg-purple-100 text-purple-600' },
  { id: 'exercise', name: 'Exercise', icon: Dumbbell, color: 'bg-green-100 text-green-600' },
];

const themes = {
  violet: {
    primary: 'bg-violet-500',
    text: 'text-violet-500',
    border: 'border-violet-500',
    lightBg: 'bg-violet-50',
    gradient: 'from-violet-500 to-fuchsia-500',
    hex: ['#8b5cf6', '#c4b5fd']
  },
  rose: {
    primary: 'bg-rose-500',
    text: 'text-rose-500',
    border: 'border-rose-500',
    lightBg: 'bg-rose-50',
    gradient: 'from-rose-500 to-orange-500',
    hex: ['#f43f5e', '#fda4af']
  },
  emerald: {
    primary: 'bg-emerald-500',
    text: 'text-emerald-500',
    border: 'border-emerald-500',
    lightBg: 'bg-emerald-50',
    gradient: 'from-emerald-500 to-teal-500',
    hex: ['#10b981', '#6ee7b7']
  }
};

export default function App() {
  const [step, setStep] = useState('onboarding');

  // IKEA effect & Smart Defaults
  const [userName, setUserName] = useState('');
  const [selectedHabits, setSelectedHabits] = useState(['water', 'read']);
  const [theme, setTheme] = useState('violet');

  // Dashboard state
  const [completedHabits, setCompletedHabits] = useState([]);
  const [showLossAversion, setShowLossAversion] = useState(false);
  const [showPremium, setShowPremium] = useState(false);

  const activeTheme = themes[theme];

  // Goal Gradient Effect
  const baseProgress = 25;
  const totalTasks = selectedHabits.length;
  const taskProgress = totalTasks > 0 ? (completedHabits.length / totalTasks) * 75 : 0;
  const totalProgress = baseProgress + taskProgress;

  const handleComplete = (id) => {
    if (!completedHabits.includes(id)) {
      setCompletedHabits([...completedHabits, id]);

      // Emotional Design: Celebrate
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: activeTheme.hex
      });
    } else {
      setCompletedHabits(completedHabits.filter(h => h !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">

        {/* ONBOARDING */}
        {step === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden p-8 border border-slate-100"
          >
            <div className="flex justify-center mb-6">
              <div className={`p-4 rounded-full bg-gradient-to-tr ${activeTheme.gradient}`}>
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>

            <h1 className="text-2xl font-bold text-center mb-2">Design Your Routine</h1>
            <p className="text-slate-500 text-center mb-8">Personalize your tracker. Let's make it yours.</p>

            <div className="space-y-6">
              <div>
                <label htmlFor="userName" className="block text-sm font-medium text-slate-700 mb-2">What should we call you?</label>
                <input
                  id="userName"
                  type="text"
                  placeholder="e.g. Alex"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-slate-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Daily goals (Pre-filled for you)</label>
                <div className="grid gap-3">
                  {habitsList.map((habit) => {
                    const isSelected = selectedHabits.includes(habit.id);
                    return (
                      <div
                        key={habit.id}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedHabits(selectedHabits.filter(id => id !== habit.id));
                          } else {
                            setSelectedHabits([...selectedHabits, habit.id]);
                          }
                        }}
                        className={`flex items-center p-3 rounded-xl cursor-pointer border-2 transition-all ${
                          isSelected ? `${activeTheme.border} ${activeTheme.lightBg}` : 'border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${habit.color} mr-3`}>
                          <habit.icon className="w-5 h-5" />
                        </div>
                        <span className="font-medium flex-1">{habit.name}</span>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                          isSelected ? `${activeTheme.primary} ${activeTheme.border}` : 'border-slate-300'
                        }`}>
                          {isSelected && <Check className="w-4 h-4 text-white" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Pick a theme</label>
                <div className="flex gap-3">
                  {['violet', 'rose', 'emerald'].map(t => (
                    <button
                      key={t}
                      aria-label={`Select ${t} theme`}
                      onClick={() => setTheme(t)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400 ${
                        t === 'violet' ? 'bg-violet-500' : t === 'rose' ? 'bg-rose-500' : 'bg-emerald-500'
                      } ${theme === t ? 'ring-4 ring-offset-2 ring-slate-300 scale-110' : 'hover:scale-105'}`}
                    >
                      {theme === t && <Check className="w-5 h-5 text-white" aria-hidden="true" />}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep('dashboard')}
                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 bg-gradient-to-r ${activeTheme.gradient}`}
              >
                Activate My Workspace <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* DASHBOARD */}
        {step === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-2xl font-bold">Hello, {userName || 'Friend'} 👋</h1>
                <p className="text-slate-500">Ready to crush your goals?</p>
              </div>
              <button
                onClick={() => setShowPremium(true)}
                aria-label="Upgrade to premium"
                className="p-2 rounded-full bg-amber-100 text-amber-600 hover:bg-amber-200 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-400"
              >
                <Crown className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6 relative overflow-hidden">
              <div className="flex justify-between items-end mb-4 relative z-10">
                <div>
                  <div className="text-sm font-medium text-slate-500 mb-1">Today's Progress</div>
                  <div className="text-2xl font-bold text-slate-800">{Math.round(totalProgress)}% Complete</div>
                </div>
                <div className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center gap-1 border border-emerald-100">
                  <Check className="w-3 h-3" /> 25% Head Start!
                </div>
              </div>
              <div className="h-4 bg-slate-100 rounded-full overflow-hidden relative z-10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${totalProgress}%` }}
                  transition={{ type: 'spring', stiffness: 50, damping: 15 }}
                  className={`h-full bg-gradient-to-r ${activeTheme.gradient}`}
                />
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {selectedHabits.map(habitId => {
                const habit = habitsList.find(h => h.id === habitId);
                const isCompleted = completedHabits.includes(habitId);

                return (
                  <motion.div
                    key={habitId}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleComplete(habitId)}
                    className={`bg-white p-4 rounded-2xl shadow-sm border cursor-pointer flex items-center transition-all ${
                      isCompleted ? 'border-slate-200 opacity-75' : 'border-slate-100 hover:shadow-md'
                    }`}
                  >
                    <div className={`p-3 rounded-xl ${isCompleted ? 'bg-slate-100 text-slate-400' : habit.color} mr-4 transition-colors`}>
                      <habit.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold ${isCompleted ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                        {habit.name}
                      </h3>
                    </div>

                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isCompleted ? `${activeTheme.primary} ${activeTheme.border}` : 'border-slate-200'
                    }`}>
                      {isCompleted && <Check className="w-5 h-5 text-white" />}
                    </div>
                  </motion.div>
                )
              })}
              {selectedHabits.length === 0 && (
                <div className="text-center py-8 text-slate-500 bg-white rounded-2xl border border-slate-100 border-dashed">
                  No habits selected. Refresh to try again!
                </div>
              )}
            </div>

            <button
              onClick={() => setShowLossAversion(true)}
              className="w-full py-4 bg-slate-800 text-white rounded-xl font-semibold shadow-lg hover:bg-slate-900 transition-colors flex justify-center items-center gap-2"
            >
              Save My Progress - Free
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOSS AVERSION MODAL */}
      <AnimatePresence>
        {showLossAversion && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl relative"
            >
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-center mb-2">Wait! Don't Lose Your Data</h2>
              <p className="text-center text-slate-500 mb-6">
                You have an active setup and {completedHabits.length} habits completed today. If you leave without saving, your custom workspace will be <span className="font-semibold text-red-500">permanently deleted</span>.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => setShowLossAversion(false)}
                  className={`w-full py-3 rounded-xl text-white font-semibold shadow-md bg-gradient-to-r ${activeTheme.gradient} hover:opacity-90 transition-opacity`}
                >
                  Protect My Progress
                </button>
                <button
                  onClick={() => setShowLossAversion(false)}
                  className="w-full py-3 rounded-xl text-red-500 font-semibold bg-red-50 hover:bg-red-100 transition-colors"
                >
                  I'm okay with losing my streak
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CONTRAST EFFECT PREMIUM MODAL */}
      <AnimatePresence>
        {showPremium && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="bg-white w-full max-w-md rounded-3xl p-1 shadow-2xl relative overflow-hidden"
            >
              <button
                onClick={() => setShowPremium(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 p-2 bg-black/5 hover:bg-black/10 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400"
              >
                <X className="w-5 h-5 text-slate-800" aria-hidden="true" />
              </button>

              <div className="bg-gradient-to-b from-amber-50 to-white rounded-[22px] p-6 pt-8 text-center border border-amber-100">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <Crown className="w-8 h-8 text-amber-500" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Unlock Super Habits</h2>
                <p className="text-slate-500 mb-8 px-4">Access unlimited habits, detailed analytics, and advanced widgets.</p>

                {/* The Anchor: High price */}
                <div className="border border-slate-200 bg-slate-50 rounded-2xl p-4 mb-5 relative opacity-60">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-slate-600">Lifetime Access</span>
                    <span className="text-xl font-bold text-slate-500">$199</span>
                  </div>
                  <p className="text-sm text-left text-slate-500">One-time payment for lifetime access.</p>
                </div>

                {/* The Target: Seems incredibly cheap in contrast */}
                <div className="border-2 border-amber-400 bg-white rounded-2xl p-5 relative shadow-xl shadow-amber-500/20 transform scale-105 z-10">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-950 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    Most Popular
                  </div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-slate-800">Monthly Plan</span>
                    <div className="text-right flex items-baseline gap-1">
                      <span className="text-3xl font-black text-amber-600">$2.99</span>
                      <span className="text-slate-500 text-sm font-medium">/mo</span>
                    </div>
                  </div>
                  <p className="text-sm text-left text-slate-500 mb-4">Cancel anytime. Just 1.5% of the lifetime price.</p>

                  <button className="w-full py-3.5 bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold rounded-xl transition-colors shadow-md shadow-amber-400/30">
                    Start Monthly Plan
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
