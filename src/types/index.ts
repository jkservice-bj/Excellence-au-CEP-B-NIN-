export type SubjectId = 'ES' | 'EST';

export type StageId = 'debutant' | 'moyen' | 'excellent' | 'tres_excellent';

export type SubCategoryES = 'Histoire' | 'Géographie' | 'Civisme' | 'Morale' | 'Code de la route';
export type SubCategoryEST =
  | 'Alimentation & Digestion'
  | 'Circuit électrique'
  | 'Machines simples'
  | 'Les premiers hommes'
  | 'Énergie autour de nous'
  | 'Corps humain & Santé'
  | 'Êtres vivants & Milieu'
  | 'Matière & Énergie'
  | 'Technologie & Outils';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  password?: string;
  school: string;
  department: string;
  avatarSeed: string;
  createdAt: number;
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  stage: StageId;
  subCategory: SubCategoryES | SubCategoryEST;
  question: string;
  options: [string, string, string, string];
  correctAnswer: number; // 0, 1, 2, 3
  explanation: string;
  cepTip?: string;
}

export interface StageProgress {
  unlocked: boolean;
  completed: boolean;
  score: number; // 0-20
  total: number;
  percentage: number;
  completedAt?: number;
  attemptsCount: number;
}

export interface UserSubjectProgress {
  debutant: StageProgress;
  moyen: StageProgress;
  excellent: StageProgress;
  tres_excellent: StageProgress;
}

export interface DailyChallengeState {
  lastCompletedDate?: string; // YYYY-MM-DD
  todayScore?: number; // 0-5
  todayBonus?: number; // Points won today
  totalBonusPoints: number;
  streakDays: number;
  completedToday?: boolean;
}

export interface UserDataStore {
  userId: string;
  progress: {
    ES: UserSubjectProgress;
    EST: UserSubjectProgress;
  };
  bookmarks: string[]; // Question IDs
  generatedImages: Array<{
    id: string;
    url: string;
    prompt: string;
    aspectRatio: string;
    createdAt: number;
  }>;
  dailyChallenge?: DailyChallengeState;
}

export interface LessonSection {
  title: string;
  content: string;
  keyPoints: string[];
  cepTips?: string;
}

export interface Lesson {
  id: string;
  subject: SubjectId;
  subCategory: SubCategoryES | SubCategoryEST;
  saNumber: string; // e.g. "SA 1"
  title: string;
  theme: string;
  overview: string;
  sections: LessonSection[];
  flashcards: Array<{ question: string; answer: string }>;
}
