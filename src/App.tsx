import React, { useState, useEffect } from 'react';
import { UserProfile, UserDataStore, SubjectId, StageId } from './types';
import { storageService } from './services/storageService';
import { WelcomeAuthModal } from './components/WelcomeAuthModal';
import { Navbar } from './components/Navbar';
import { LessonsView } from './components/LessonsView';
import { QuizView } from './components/QuizView';
import { IllustrationStudio } from './components/IllustrationStudio';
import { StudentProfileView } from './components/StudentProfileView';
import { AITutorDrawer } from './components/AITutorDrawer';
import { Bot, Sparkles } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [userData, setUserData] = useState<UserDataStore | null>(null);
  const [activeView, setActiveView] = useState<'lessons-es' | 'lessons-est' | 'quiz' | 'studio' | 'profile'>('quiz');
  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize storage and check for existing active session
  useEffect(() => {
    storageService.init();
    const user = storageService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      const data = storageService.getUserData(user.id);
      setUserData(data);
    }
    setIsLoaded(true);
  }, []);

  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    const data = storageService.getUserData(user.id);
    setUserData(data);
    setActiveView('quiz');
  };

  const handleLogout = () => {
    storageService.logout();
    setCurrentUser(null);
    setUserData(null);
    setIsTutorOpen(false);
  };

  const handleUserDataUpdate = (newData: UserDataStore) => {
    setUserData(newData);
  };

  const handleNavigateToLessons = (subject: SubjectId) => {
    setActiveView(subject === 'ES' ? 'lessons-es' : 'lessons-est');
  };

  const handleLaunchQuizFromLessons = (_subject: SubjectId) => {
    setActiveView('quiz');
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
          <span>Chargement d'Excellence au CEP Bénin...</span>
        </div>
      </div>
    );
  }

  // If user is not logged in, show the mandatory Welcome screen with two auth windows
  if (!currentUser || !userData) {
    return <WelcomeAuthModal onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Top Bar Navigation conforming to the Top Bar Contract */}
      <Navbar
        currentUser={currentUser}
        activeView={activeView}
        onNavigate={(view) => setActiveView(view)}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeView === 'quiz' && (
          <QuizView
            currentUser={currentUser}
            userData={userData}
            onUserDataUpdate={handleUserDataUpdate}
            onNavigateToLessons={handleNavigateToLessons}
          />
        )}

        {activeView === 'lessons-es' && (
          <LessonsView
            initialSubject="ES"
            onLaunchQuiz={handleLaunchQuizFromLessons}
          />
        )}

        {activeView === 'lessons-est' && (
          <LessonsView
            initialSubject="EST"
            onLaunchQuiz={handleLaunchQuizFromLessons}
          />
        )}

        {activeView === 'studio' && (
          <IllustrationStudio
            currentUser={currentUser}
            userData={userData}
            onUserDataUpdate={handleUserDataUpdate}
          />
        )}

        {activeView === 'profile' && (
          <StudentProfileView
            currentUser={currentUser}
            userData={userData}
            onLaunchQuizStage={(_sub: SubjectId, _stg: StageId) => {
              setActiveView('quiz');
            }}
          />
        )}
      </main>

      {/* Floating Pedagogical Assistant Button */}
      <button
        onClick={() => setIsTutorOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-3 px-4 rounded-full shadow-lg border border-emerald-500/50 flex items-center gap-2 transition-transform hover:scale-105"
        title="Poser une question à Maître Bio"
      >
        <Bot className="w-4 h-4 text-amber-300" />
        <span className="hidden sm:inline">Maître Bio · Tuteur CEP</span>
      </button>

      {/* AI Tutor Drawer Component */}
      <AITutorDrawer isOpen={isTutorOpen} onClose={() => setIsTutorOpen(false)} />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Excellence au CEP Bénin</span>
            <span>·</span>
            <span>Programme Officiel CM2 (ES & EST)</span>
          </div>

          <div className="text-slate-400 text-[11px]">
            « Fraternité - Justice - Travail » · République du Bénin
          </div>
        </div>
      </footer>
    </div>
  );
}
