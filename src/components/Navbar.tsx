import React from 'react';
import { UserProfile } from '../types';
import { LogOut, User, Cloud } from 'lucide-react';

interface NavbarProps {
  currentUser: UserProfile;
  activeView: 'lessons-es' | 'lessons-est' | 'quiz' | 'studio' | 'profile';
  onNavigate: (view: 'lessons-es' | 'lessons-est' | 'quiz' | 'studio' | 'profile') => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeView,
  onNavigate,
  onLogout,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => onNavigate('quiz')}
          className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-700 transition-colors flex items-center gap-2"
        >
          <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" />
          <span>Excellence au CEP Bénin</span>
        </button>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-medium text-slate-600">
          <button
            onClick={() => onNavigate('lessons-es')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
              activeView === 'lessons-es'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-600'
                : 'hover:text-slate-900'
            }`}
          >
            Leçons ES
          </button>
          <button
            onClick={() => onNavigate('lessons-est')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
              activeView === 'lessons-est'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-600'
                : 'hover:text-slate-900'
            }`}
          >
            Leçons EST
          </button>
          <button
            onClick={() => onNavigate('quiz')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
              activeView === 'quiz'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-600'
                : 'hover:text-slate-900'
            }`}
          >
            Mode Quiz
          </button>
          <button
            onClick={() => onNavigate('studio')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
              activeView === 'studio'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-600'
                : 'hover:text-slate-900'
            }`}
          >
            Atelier Schémas
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
              activeView === 'profile'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-600'
                : 'hover:text-slate-900'
            }`}
          >
            Mon Bilan
          </button>
        </nav>

        {/* Zone 3: 1 primary action (User profile badge + Cloud status + Logout) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 text-[11px] text-emerald-800 bg-emerald-50 py-1 px-2.5 rounded-lg border border-emerald-200" title="Synchronisation Firestore Cloud active">
            <Cloud className="w-3.5 h-3.5 text-emerald-600" />
            <span className="font-medium">Firebase Synchro</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-700 bg-slate-100 py-1.5 px-3 rounded-lg border border-slate-200">
            <User className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="font-semibold text-slate-900 max-w-[120px] truncate">
              {currentUser.name}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500 max-w-[100px] truncate">{currentUser.department.split(' ')[0]}</span>
          </div>

          <button
            onClick={onLogout}
            title="Se déconnecter"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Déconnexion</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation row */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-slate-50/80 px-2 py-2 text-xs">
        <button
          onClick={() => onNavigate('lessons-es')}
          className={`px-2 py-1 font-medium ${activeView === 'lessons-es' ? 'text-emerald-700 font-bold' : 'text-slate-600'}`}
        >
          ES
        </button>
        <button
          onClick={() => onNavigate('lessons-est')}
          className={`px-2 py-1 font-medium ${activeView === 'lessons-est' ? 'text-emerald-700 font-bold' : 'text-slate-600'}`}
        >
          EST
        </button>
        <button
          onClick={() => onNavigate('quiz')}
          className={`px-2 py-1 font-medium ${activeView === 'quiz' ? 'text-emerald-700 font-bold' : 'text-slate-600'}`}
        >
          Quiz
        </button>
        <button
          onClick={() => onNavigate('studio')}
          className={`px-2 py-1 font-medium ${activeView === 'studio' ? 'text-emerald-700 font-bold' : 'text-slate-600'}`}
        >
          Schémas
        </button>
        <button
          onClick={() => onNavigate('profile')}
          className={`px-2 py-1 font-medium ${activeView === 'profile' ? 'text-emerald-700 font-bold' : 'text-slate-600'}`}
        >
          Bilan
        </button>
      </div>
    </header>
  );
};
