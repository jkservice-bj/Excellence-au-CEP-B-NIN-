import { UserProfile, UserDataStore, UserSubjectProgress, StageId, SubjectId } from '../types';
import {
  saveUserProfileToFirestore,
  getUserProfileFromFirestore,
  saveUserDataToFirestore,
  getUserDataFromFirestore,
} from './firebase';

const USERS_KEY = 'cep_benin_users_v2';
const CURRENT_USER_KEY = 'cep_benin_active_session_v2';
const DATA_PREFIX = 'cep_benin_user_data_';

const initialStageProgress = (unlocked = false) => ({
  unlocked,
  completed: false,
  score: 0,
  total: 20,
  percentage: 0,
  attemptsCount: 0,
});

export const createDefaultSubjectProgress = (): UserSubjectProgress => ({
  debutant: initialStageProgress(true), // Stage 1 is unlocked initially
  moyen: initialStageProgress(false),
  excellent: initialStageProgress(false),
  tres_excellent: initialStageProgress(false),
});

export const getTodayDateString = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const getYesterdayDateString = (): string => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const createDefaultUserData = (userId: string): UserDataStore => ({
  userId,
  progress: {
    ES: createDefaultSubjectProgress(),
    EST: createDefaultSubjectProgress(),
  },
  bookmarks: [],
  generatedImages: [],
  dailyChallenge: {
    totalBonusPoints: 0,
    streakDays: 0,
    completedToday: false,
  },
});

// Seed accounts for easy testing and demonstration of data isolation
const DEMO_USERS: UserProfile[] = [
  {
    id: 'user_koffi_01',
    name: 'Koffi Mensah',
    email: 'koffi@ecole.bj',
    password: 'password123',
    school: 'Complexe Scolaire Akpakpa Centre',
    department: 'Littoral (Cotonou)',
    avatarSeed: 'Koffi',
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: 'user_aissatou_02',
    name: 'Aïssatou Bio',
    email: 'aissatou@ecole.bj',
    password: 'password123',
    school: 'École Primaire Publique Zongo',
    department: 'Borgou (Parakou)',
    avatarSeed: 'Aissatou',
    createdAt: Date.now() - 86400000 * 3,
  },
];

export const storageService = {
  // Initialize storage with demo users if empty
  init() {
    const rawUsers = localStorage.getItem(USERS_KEY);
    if (!rawUsers) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEMO_USERS));
      // Initialize demo data for Koffi (e.g., started stage Débutant)
      const koffiData = createDefaultUserData('user_koffi_01');
      koffiData.progress.ES.debutant = {
        unlocked: true,
        completed: true,
        score: 18,
        total: 20,
        percentage: 90,
        completedAt: Date.now() - 3600000 * 5,
        attemptsCount: 1,
      };
      koffiData.progress.ES.moyen.unlocked = true;
      localStorage.setItem(DATA_PREFIX + 'user_koffi_01', JSON.stringify(koffiData));

      // Demo data for Aïssatou (she is working on EST)
      const aissatouData = createDefaultUserData('user_aissatou_02');
      aissatouData.progress.EST.debutant = {
        unlocked: true,
        completed: true,
        score: 19,
        total: 20,
        percentage: 95,
        completedAt: Date.now() - 3600000 * 2,
        attemptsCount: 1,
      };
      aissatouData.progress.EST.moyen.unlocked = true;
      localStorage.setItem(DATA_PREFIX + 'user_aissatou_02', JSON.stringify(aissatouData));
    }
  },

  getUsers(): UserProfile[] {
    this.init();
    try {
      const data = localStorage.getItem(USERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  getCurrentUser(): UserProfile | null {
    try {
      const currentId = localStorage.getItem(CURRENT_USER_KEY);
      if (!currentId) return null;
      const users = this.getUsers();
      return users.find((u) => u.id === currentId) || null;
    } catch {
      return null;
    }
  },

  login(email: string, password?: string): { success: boolean; user?: UserProfile; error?: string } {
    const users = this.getUsers();
    const cleanEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return { success: false, error: "Aucun compte trouvé avec cet e-mail. Veuillez vous inscrire." };
    }

    if (password && user.password && user.password !== password) {
      return { success: false, error: 'Mot de passe incorrect.' };
    }

    localStorage.setItem(CURRENT_USER_KEY, user.id);
    return { success: true, user };
  },

  register(data: {
    name: string;
    email: string;
    password?: string;
    school: string;
    department: string;
  }): { success: boolean; user?: UserProfile; error?: string } {
    const users = this.getUsers();
    const cleanEmail = data.email.trim().toLowerCase();

    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'Un compte avec cette adresse e-mail existe déjà.' };
    }

    const newUser: UserProfile = {
      id: 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      name: data.name.trim(),
      email: cleanEmail,
      password: data.password || 'password123',
      school: data.school.trim() || 'École Primaire Publique',
      department: data.department || 'Ouémé (Porto-Novo)',
      avatarSeed: data.name.trim(),
      createdAt: Date.now(),
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Create fresh isolated user data
    const newUserData = createDefaultUserData(newUser.id);
    localStorage.setItem(DATA_PREFIX + newUser.id, JSON.stringify(newUserData));

    // Synchronize user profile and initial progress with Firestore
    saveUserProfileToFirestore(newUser).catch(() => {});
    saveUserDataToFirestore(newUserData).catch(() => {});

    // Log the user in
    localStorage.setItem(CURRENT_USER_KEY, newUser.id);

    return { success: true, user: newUser };
  },

  logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  // ISOLATED USER DATA ACCESS (Strictly partitioned by userId)
  getUserData(userId: string): UserDataStore {
    try {
      const raw = localStorage.getItem(DATA_PREFIX + userId);
      if (raw) {
        const parsed: UserDataStore = JSON.parse(raw);
        if (!parsed.dailyChallenge) {
          parsed.dailyChallenge = {
            totalBonusPoints: 0,
            streakDays: 0,
            completedToday: false,
          };
        }
        const today = getTodayDateString();
        parsed.dailyChallenge.completedToday = parsed.dailyChallenge.lastCompletedDate === today;
        return parsed;
      }
    } catch (e) {
      console.error('Error reading user data:', e);
    }
    const freshData = createDefaultUserData(userId);
    this.saveUserData(userId, freshData);
    return freshData;
  },

  saveUserData(userId: string, data: UserDataStore) {
    try {
      localStorage.setItem(DATA_PREFIX + userId, JSON.stringify(data));
      // Asynchronously synchronize with Firestore cloud database
      saveUserDataToFirestore(data).catch((err) => {
        console.warn('Firestore cloud sync notice:', err?.message || err);
      });
    } catch (e) {
      console.error('Error saving user data:', e);
    }
  },

  async syncWithFirestore(userId: string): Promise<UserDataStore | null> {
    try {
      const cloudData = await getUserDataFromFirestore(userId);
      if (cloudData) {
        localStorage.setItem(DATA_PREFIX + userId, JSON.stringify(cloudData));
        return cloudData;
      }
    } catch (e) {
      console.warn('Cloud sync error:', e);
    }
    return null;
  },

  // Record a quiz stage score and conditionally unlock the next stage
  saveQuizStageResult(
    userId: string,
    subject: SubjectId,
    stage: StageId,
    score: number,
    total: number
  ): {
    nextStageUnlocked: boolean;
    nextStageId?: StageId;
    isPass: boolean;
    updatedData: UserDataStore;
  } {
    const userData = this.getUserData(userId);
    const subProgress = userData.progress[subject];
    const currentStageProgress = subProgress[stage];

    const percentage = Math.round((score / total) * 100);
    const isPass = percentage >= 60; // 60% passing grade to unlock next tier

    currentStageProgress.completed = true;
    currentStageProgress.score = Math.max(currentStageProgress.score, score);
    currentStageProgress.total = total;
    currentStageProgress.percentage = Math.max(currentStageProgress.percentage, percentage);
    currentStageProgress.completedAt = Date.now();
    currentStageProgress.attemptsCount += 1;

    let nextStageUnlocked = false;
    let nextStageId: StageId | undefined;

    // Progression logic
    if (isPass) {
      if (stage === 'debutant' && !subProgress.moyen.unlocked) {
        subProgress.moyen.unlocked = true;
        nextStageUnlocked = true;
        nextStageId = 'moyen';
      } else if (stage === 'moyen' && !subProgress.excellent.unlocked) {
        subProgress.excellent.unlocked = true;
        nextStageUnlocked = true;
        nextStageId = 'excellent';
      } else if (stage === 'excellent' && !subProgress.tres_excellent.unlocked) {
        subProgress.tres_excellent.unlocked = true;
        nextStageUnlocked = true;
        nextStageId = 'tres_excellent';
      }
    }

    this.saveUserData(userId, userData);

    return {
      nextStageUnlocked,
      nextStageId,
      isPass,
      updatedData: userData,
    };
  },

  saveGeneratedImage(userId: string, item: { url: string; prompt: string; aspectRatio: string }) {
    const userData = this.getUserData(userId);
    userData.generatedImages.unshift({
      id: 'img_' + Date.now(),
      url: item.url,
      prompt: item.prompt,
      aspectRatio: item.aspectRatio,
      createdAt: Date.now(),
    });
    this.saveUserData(userId, userData);
  },

  toggleBookmark(userId: string, questionId: string) {
    const userData = this.getUserData(userId);
    const index = userData.bookmarks.indexOf(questionId);
    if (index >= 0) {
      userData.bookmarks.splice(index, 1);
    } else {
      userData.bookmarks.push(questionId);
    }
    this.saveUserData(userId, userData);
    return userData.bookmarks;
  },

  // Save the Daily Challenge outcome and calculate streak & bonus points
  saveDailyChallengeResult(
    userId: string,
    score: number,
    total: number = 5
  ): {
    bonusWon: number;
    newTotalBonus: number;
    streak: number;
    updatedData: UserDataStore;
  } {
    const userData = this.getUserData(userId);
    if (!userData.dailyChallenge) {
      userData.dailyChallenge = {
        totalBonusPoints: 0,
        streakDays: 0,
        completedToday: false,
      };
    }

    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();
    const alreadyPlayedToday = userData.dailyChallenge.lastCompletedDate === today;

    // 10 pts per correct answer + 20 pts extra for perfection (5/5)
    let bonusWon = score * 10;
    if (score === total && total >= 5) {
      bonusWon += 20; // 70 bonus points for 5/5
    }

    let streak = userData.dailyChallenge.streakDays;

    if (!alreadyPlayedToday) {
      if (userData.dailyChallenge.lastCompletedDate === yesterday) {
        streak += 1;
      } else {
        streak = 1;
      }
      userData.dailyChallenge.totalBonusPoints += bonusWon;
    } else {
      // If played again today, award difference if score improved
      const previousBonus = userData.dailyChallenge.todayBonus || 0;
      if (bonusWon > previousBonus) {
        userData.dailyChallenge.totalBonusPoints += (bonusWon - previousBonus);
      }
    }

    userData.dailyChallenge.lastCompletedDate = today;
    userData.dailyChallenge.todayScore = Math.max(userData.dailyChallenge.todayScore || 0, score);
    userData.dailyChallenge.todayBonus = Math.max(userData.dailyChallenge.todayBonus || 0, bonusWon);
    userData.dailyChallenge.streakDays = streak;
    userData.dailyChallenge.completedToday = true;

    this.saveUserData(userId, userData);

    return {
      bonusWon,
      newTotalBonus: userData.dailyChallenge.totalBonusPoints,
      streak,
      updatedData: userData,
    };
  },
};
