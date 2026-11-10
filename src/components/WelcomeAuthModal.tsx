import React, { useState } from 'react';
import { UserProfile } from '../types';
import { storageService, createDefaultUserData } from '../services/storageService';
import {
  signInWithGoogle,
  getUserProfileFromFirestore,
  saveUserProfileToFirestore,
  getUserDataFromFirestore,
  saveUserDataToFirestore,
} from '../services/firebase';
import {
  LogIn,
  UserPlus,
  GraduationCap,
  Award,
  ShieldCheck,
  MapPin,
  School,
  CloudCheck,
  Sparkles,
} from 'lucide-react';

interface WelcomeAuthModalProps {
  onLoginSuccess: (user: UserProfile) => void;
}

const BENIN_DEPARTMENTS = [
  'Alibori (Kandi)',
  'Atacora (Natitingou)',
  'Atlantique (Allada)',
  'Borgou (Parakou)',
  'Collines (Dassa-Zoumè)',
  'Couffo (Aplahoué)',
  'Donga (Djougou)',
  'Littoral (Cotonou)',
  'Mono (Lokossa)',
  'Ouémé (Porto-Novo)',
  'Plateau (Pobè)',
  'Zou (Abomey)',
];

export const WelcomeAuthModal: React.FC<WelcomeAuthModalProps> = ({ onLoginSuccess }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regSchool, setRegSchool] = useState('');
  const [regDept, setRegDept] = useState(BENIN_DEPARTMENTS[7]); // Littoral by default
  const [regError, setRegError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setIsLoadingGoogle(true);
    setLoginError(null);
    setRegError(null);
    try {
      const fbUser = await signInWithGoogle();
      
      // Try to load existing profile from Firestore
      let profile = await getUserProfileFromFirestore(fbUser.uid);
      if (!profile) {
        // Create new profile for first-time Google sign-in
        profile = {
          id: fbUser.uid,
          name: fbUser.displayName || 'Élève CM2 Bénin',
          email: fbUser.email || 'eleve@ecole.bj',
          school: 'École Primaire Bénin',
          department: 'Littoral (Cotonou)',
          avatarSeed: fbUser.displayName || 'Bio',
          createdAt: Date.now(),
        };
        await saveUserProfileToFirestore(profile);
      }

      // Check for user data in Firestore
      const cloudData = await getUserDataFromFirestore(fbUser.uid);
      if (cloudData) {
        storageService.saveUserData(fbUser.uid, cloudData);
      } else {
        const freshData = createDefaultUserData(fbUser.uid);
        storageService.saveUserData(fbUser.uid, freshData);
        await saveUserDataToFirestore(freshData);
      }

      // Register or update in local cache
      const users = storageService.getUsers();
      const existingIdx = users.findIndex((u) => u.id === profile!.id);
      if (existingIdx >= 0) {
        users[existingIdx] = profile;
      } else {
        users.push(profile);
      }
      localStorage.setItem('cep_benin_users_v2', JSON.stringify(users));
      localStorage.setItem('cep_benin_active_session_v2', profile.id);

      onLoginSuccess(profile);
    } catch (err: any) {
      console.error('Google sign-in failure:', err);
      setLoginError(
        err?.message?.includes('popup-closed-by-user')
          ? 'Fenêtre de connexion fermée. Vous pouvez aussi vous connecter avec e-mail.'
          : 'Impossible de joindre le service Google Auth. Vérifiez votre connexion.'
      );
    } finally {
      setIsLoadingGoogle(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (!loginEmail.trim()) {
      setLoginError('Veuillez saisir votre adresse e-mail.');
      return;
    }

    const res = storageService.login(loginEmail, loginPassword);
    if (res.success && res.user) {
      onLoginSuccess(res.user);
    } else {
      setLoginError(res.error || 'Erreur lors de la connexion.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError(null);

    if (!regName.trim()) {
      setRegError("Veuillez indiquer le nom de l'élève.");
      return;
    }
    if (!regEmail.trim()) {
      setRegError("Veuillez indiquer une adresse e-mail valide.");
      return;
    }

    const res = storageService.register({
      name: regName,
      email: regEmail,
      password: regPassword || 'password123',
      school: regSchool.trim() || 'École Primaire Publique',
      department: regDept,
    });

    if (res.success && res.user) {
      onLoginSuccess(res.user);
    } else {
      setRegError(res.error || "Erreur lors de l'inscription.");
    }
  };

  const handleQuickDemoLogin = (email: string) => {
    const res = storageService.login(email);
    if (res.success && res.user) {
      onLoginSuccess(res.user);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center p-4 md:p-8 relative overflow-hidden">
      {/* Decorative backdrop elements with Benin colors subtly */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img
          src="/src/assets/images/hero_cep_benin_1793991518836.jpg"
          alt="Écoliers du Bénin"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover filter blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-950/90" />
      </div>

      {/* Main card container */}
      <div className="relative z-10 w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col md:flex-row my-auto">
        {/* Left Side: Welcome Banner & Hero */}
        <div className="md:w-5/12 bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-900 p-8 text-white flex flex-col justify-between relative">
          <div>
            {/* National emblem badge */}
            <div className="flex items-center gap-2 mb-6 text-xs text-emerald-200 font-medium">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>République du Bénin</span>
              <span aria-hidden="true">·</span>
              <span>Examen du CEP</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight text-white mb-3">
              Bienvenue sur <br />
              <span className="text-amber-300">Excellence au CEP, Bénin</span>
            </h1>

            <p className="text-sm text-emerald-100/90 leading-relaxed mb-6">
              La plateforme nationale d’entraînement et de révision des cours de CM2 en <strong>Éducation Sociale (ES)</strong> et <strong>Éducation Scientifique et Technologique (EST)</strong>.
            </p>

            <div className="space-y-3 text-xs text-emerald-100">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Leçons complètes & Situations d'Apprentissage officielles</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Quiz par étapes : Débutant, Moyen, Excellent, Très Excellent</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Données strictement individuelles et sécurisées pour chaque élève</span>
              </div>
            </div>
          </div>

          {/* Quick Demo Switcher */}
          <div className="mt-8 pt-6 border-t border-emerald-700/60">
            <p className="text-xs text-emerald-200 font-medium mb-2.5">
              Profils de démonstration prêts à tester :
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('koffi@ecole.bj')}
                className="bg-emerald-700/50 hover:bg-emerald-700 text-left p-2 rounded-lg transition-colors border border-emerald-600/50"
              >
                <div className="font-semibold text-white truncate">Koffi Mensah</div>
                <div className="text-[10px] text-emerald-200 truncate">Cotonou (Littoral)</div>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('aissatou@ecole.bj')}
                className="bg-emerald-700/50 hover:bg-emerald-700 text-left p-2 rounded-lg transition-colors border border-emerald-600/50"
              >
                <div className="font-semibold text-white truncate">Aïssatou Bio</div>
                <div className="text-[10px] text-emerald-200 truncate">Parakou (Borgou)</div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Authentication Windows (Connexion / Inscription) */}
        <div className="md:w-7/12 p-8 md:p-10 bg-white flex flex-col justify-center">
          {/* Tab Switcher - The two authentication windows */}
          <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2.5 text-xs md:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === 'login'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Fenêtre 1 : Connexion</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2.5 text-xs md:text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === 'register'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Fenêtre 2 : Inscription</span>
            </button>
          </div>

          {/* FENÊTRE 1 : CONNEXION */}
          {activeTab === 'login' ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 font-display">
                  Espace Connexion Élève
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Connectez-vous pour retrouver vos quiz, vos scores et vos étapes débloquées.
                </p>
              </div>

              {loginError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700">
                  {loginError}
                </div>
              )}

              {/* Google Sign-in Firebase button */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoadingGoogle}
                className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs md:text-sm rounded-lg border border-slate-300 shadow-xs transition-colors flex items-center justify-center gap-3 disabled:opacity-60 cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>
                  {isLoadingGoogle
                    ? 'Connexion Firebase en cours...'
                    : 'Continuer avec Google (Firebase)'}
                </span>
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-3 text-[11px] text-slate-400 font-medium uppercase tracking-wider">
                  ou avec e-mail
                </span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Adresse E-mail
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="ex: koffi@ecole.bj"
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 mt-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Accéder à mes cours et quiz</span>
                </button>
              </form>

              <div className="text-center pt-1">
                <span className="text-xs text-slate-500">Pas encore de compte ? </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('register')}
                  className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold hover:underline"
                >
                  Créer un compte élève gratuit
                </button>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Base Firestore connectée · Données strictement individuelles</span>
              </div>
            </div>
          ) : (
            /* FENÊTRE 2 : INSCRIPTION */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 font-display">
                  Nouvelle Inscription Élève CM2
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Créez votre dossier individuel. Vos données seront privées et séparées.
                </p>
              </div>

              {regError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700">
                  {regError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nom & Prénom de l'élève
                  </label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="ex: Dossou Sègla"
                    required
                    className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Adresse E-mail
                  </label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="ex: segla@ecole.bj"
                    required
                    className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <School className="w-3.5 h-3.5 text-slate-400" />
                    <span>École / Complexe scolaire</span>
                  </label>
                  <input
                    type="text"
                    value={regSchool}
                    onChange={(e) => setRegSchool(e.target.value)}
                    placeholder="ex: EPP Cadjèhoun Centre"
                    className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>Département</span>
                  </label>
                  <select
                    value={regDept}
                    onChange={(e) => setRegDept(e.target.value)}
                    className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  >
                    {BENIN_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Choisissez un mot de passe mémorisable"
                  className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 mt-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Créer mon compte & Démarrer</span>
              </button>

              <div className="text-center pt-1">
                <span className="text-xs text-slate-500">Déjà inscrit ? </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('login')}
                  className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold hover:underline"
                >
                  Se connecter à mon compte
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
