import React, { useState } from 'react';
import { SubjectId, StageId, QuizQuestion, UserProfile, UserDataStore } from '../types';
import { ES_QUIZ_QUESTIONS } from '../data/esQuizData';
import { EST_QUIZ_QUESTIONS } from '../data/estQuizData';
import { STAGE_CONFIG, MOTIVATIONS } from '../data/motivations';
import { storageService } from '../services/storageService';
import confetti from 'canvas-confetti';
import {
  Lock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Sparkles,
  Bookmark,
  ChevronRight,
  TrendingUp,
  GraduationCap,
  Zap,
  Flame,
  Trophy,
  Star
} from 'lucide-react';
import { getTodayDateString } from '../services/storageService';
import { DailyChallengeRunner } from './DailyChallengeRunner';

interface QuizViewProps {
  currentUser: UserProfile;
  userData: UserDataStore;
  onUserDataUpdate: (newData: UserDataStore) => void;
  onNavigateToLessons: (subject: SubjectId) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  currentUser,
  userData,
  onUserDataUpdate,
  onNavigateToLessons,
}) => {
  // Navigation within Quiz
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('ES');
  const [selectedStage, setSelectedStage] = useState<StageId | null>(null);
  const [quizMode, setQuizMode] = useState<'study' | 'exam'>('study'); // study = instant feedback; exam = at the end

  // Active quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [completionResult, setCompletionResult] = useState<{
    score: number;
    total: number;
    isPass: boolean;
    nextStageUnlocked: boolean;
    nextStageId?: StageId;
  } | null>(null);

  // Motivational quote rotating
  const currentQuote = MOTIVATIONS[currentQuestionIndex % MOTIVATIONS.length];

  // Daily Challenge State
  const [isDailyChallengeActive, setIsDailyChallengeActive] = useState(false);
  const [dailyQuestions, setDailyQuestions] = useState<QuizQuestion[]>([]);
  const [dailyQuestionIndex, setDailyQuestionIndex] = useState(0);
  const [dailyUserAnswers, setDailyUserAnswers] = useState<Record<number, number>>({});
  const [dailySelectedOption, setDailySelectedOption] = useState<number | null>(null);
  const [dailyShowExplanation, setDailyShowExplanation] = useState(false);
  const [dailyFinished, setDailyFinished] = useState(false);
  const [dailyResult, setDailyResult] = useState<{
    score: number;
    total: number;
    bonusWon: number;
    streak: number;
    newTotalBonus: number;
  } | null>(null);

  // Helper to pick 5 randomized daily questions mixed across ES & EST based on today's date
  const generateDailyQuestions = (): QuizQuestion[] => {
    const allES = ES_QUIZ_QUESTIONS;
    const allEST = EST_QUIZ_QUESTIONS;
    const today = getTodayDateString();

    let hash = 0;
    for (let i = 0; i < today.length; i++) {
      hash = (hash << 5) - hash + today.charCodeAt(i);
      hash |= 0;
    }
    const posHash = Math.abs(hash);

    const esCount = posHash % 2 === 0 ? 3 : 2;
    const estCount = 5 - esCount;

    const picked: QuizQuestion[] = [];
    for (let i = 0; i < esCount; i++) {
      const idx = (posHash * 11 + i * 17) % allES.length;
      picked.push(allES[idx]);
    }
    for (let j = 0; j < estCount; j++) {
      const idx = (posHash * 13 + j * 19) % allEST.length;
      picked.push(allEST[j ? (idx + j * 7) % allEST.length : idx]);
    }
    return picked;
  };

  const handleStartDailyChallenge = () => {
    const questions = generateDailyQuestions();
    setDailyQuestions(questions);
    setDailyQuestionIndex(0);
    setDailyUserAnswers({});
    setDailySelectedOption(null);
    setDailyShowExplanation(false);
    setDailyFinished(false);
    setDailyResult(null);
    setIsDailyChallengeActive(true);
    setSelectedStage(null);
  };

  const handleSelectDailyOption = (optIdx: number) => {
    if (dailyShowExplanation) return;
    setDailySelectedOption(optIdx);
    setDailyShowExplanation(true);
    setDailyUserAnswers((prev) => ({
      ...prev,
      [dailyQuestionIndex]: optIdx,
    }));

    const isCorrect = optIdx === dailyQuestions[dailyQuestionIndex].correctAnswer;
    playBeep(isCorrect);
  };

  const handleNextDailyQuestion = () => {
    if (dailyQuestionIndex + 1 < dailyQuestions.length) {
      const nextIdx = dailyQuestionIndex + 1;
      setDailyQuestionIndex(nextIdx);
      setDailySelectedOption(dailyUserAnswers[nextIdx] ?? null);
      setDailyShowExplanation(dailyUserAnswers[nextIdx] !== undefined);
    } else {
      finishDailyChallenge();
    }
  };

  const finishDailyChallenge = () => {
    let score = 0;
    const finalAnswers = { ...dailyUserAnswers };
    if (dailySelectedOption !== null) {
      finalAnswers[dailyQuestionIndex] = dailySelectedOption;
    }

    dailyQuestions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctAnswer) {
        score += 1;
      }
    });

    const res = storageService.saveDailyChallengeResult(currentUser.id, score, 5);
    onUserDataUpdate(res.updatedData);

    setDailyResult({
      score,
      total: 5,
      bonusWon: res.bonusWon,
      streak: res.streak,
      newTotalBonus: res.newTotalBonus,
    });
    setDailyFinished(true);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#ef4444', '#3b82f6'],
      });
    } catch (e) {
      console.log(e);
    }
  };

  // Subject questions pool
  const questionsPool = selectedSubject === 'ES' ? ES_QUIZ_QUESTIONS : EST_QUIZ_QUESTIONS;

  // Filter questions for the selected stage (20 questions)
  const currentStageQuestions: QuizQuestion[] = selectedStage
    ? questionsPool.filter((q) => q.stage === selectedStage)
    : [];

  const currentSubjectProgress = userData.progress[selectedSubject];

  const handleStartStage = (stage: StageId) => {
    const isUnlocked = currentSubjectProgress[stage].unlocked;
    if (!isUnlocked) return;

    setSelectedStage(stage);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setSelectedOption(null);
    setShowExplanation(false);
    setQuizFinished(false);
    setCompletionResult(null);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (showExplanation && quizMode === 'study') return; // locked once validated

    setSelectedOption(optionIndex);

    if (quizMode === 'study') {
      setShowExplanation(true);
      setUserAnswers((prev) => ({
        ...prev,
        [currentQuestionIndex]: optionIndex,
      }));

      // Play audio feedback synthetic chime
      const isCorrect = optionIndex === currentStageQuestions[currentQuestionIndex].correctAnswer;
      playBeep(isCorrect);
    }
  };

  const handleNextQuestion = () => {
    if (quizMode === 'exam' && selectedOption !== null) {
      setUserAnswers((prev) => ({
        ...prev,
        [currentQuestionIndex]: selectedOption,
      }));
    }

    if (currentQuestionIndex + 1 < currentStageQuestions.length) {
      const nextIdx = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIdx);
      setSelectedOption(userAnswers[nextIdx] ?? null);
      setShowExplanation(quizMode === 'study' && userAnswers[nextIdx] !== undefined);
    } else {
      finishQuiz();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      const prevIdx = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevIdx);
      setSelectedOption(userAnswers[prevIdx] ?? null);
      setShowExplanation(quizMode === 'study' && userAnswers[prevIdx] !== undefined);
    }
  };

  const finishQuiz = () => {
    // Calculate final score
    let calculatedScore = 0;
    const finalAnswers = { ...userAnswers };
    if (selectedOption !== null) {
      finalAnswers[currentQuestionIndex] = selectedOption;
    }

    currentStageQuestions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctAnswer) {
        calculatedScore += 1;
      }
    });

    const total = currentStageQuestions.length || 20;

    // Save result to isolated user storage
    const result = storageService.saveQuizStageResult(
      currentUser.id,
      selectedSubject,
      selectedStage!,
      calculatedScore,
      total
    );

    onUserDataUpdate(result.updatedData);

    setCompletionResult({
      score: calculatedScore,
      total,
      isPass: result.isPass,
      nextStageUnlocked: result.nextStageUnlocked,
      nextStageId: result.nextStageId,
    });
    setQuizFinished(true);

    if (result.isPass) {
      // Fire celebration confetti!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#059669', '#d97706', '#dc2626', '#2563eb'],
        });
      } catch (e) {
        console.log(e);
      }
    }
  };

  const handleNextStageTransition = () => {
    if (!completionResult?.nextStageId) return;
    handleStartStage(completionResult.nextStageId);
  };

  // Synthetic sound chime without any external audio file
  const playBeep = (isSuccess: boolean) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (isSuccess) {
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.08); // A5
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else {
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.setValueAtTime(220, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      }
    } catch {
      // AudioContext may be restricted by browser until user gesture
    }
  };

  const handleToggleBookmark = (questionId: string) => {
    const updated = storageService.toggleBookmark(currentUser.id, questionId);
    onUserDataUpdate({
      ...userData,
      bookmarks: updated,
    });
  };

  // -------------------------------------------------------------
  // RENDER: DAILY CHALLENGE PLAYER / RESULTS
  // -------------------------------------------------------------
  if (isDailyChallengeActive) {
    return (
      <DailyChallengeRunner
        currentUser={currentUser}
        questions={dailyQuestions}
        onComplete={(score, total) => {
          const res = storageService.saveDailyChallengeResult(currentUser.id, score, total);
          onUserDataUpdate(res.updatedData);
          return {
            bonusWon: res.bonusWon,
            streak: res.streak,
            newTotalBonus: res.newTotalBonus,
          };
        }}
        onClose={() => setIsDailyChallengeActive(false)}
        playBeep={playBeep}
      />
    );
  }

  // -------------------------------------------------------------
  // RENDER: STAGES SELECTION VIEW (When no stage is currently active)
  // -------------------------------------------------------------
  if (!selectedStage) {
    const stagesList: StageId[] = ['debutant', 'moyen', 'excellent', 'tres_excellent'];

    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Banner with Benin National Touch */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-slate-900 rounded-2xl p-6 md:p-8 text-white mb-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Programme officiel du CM2 au Bénin</span>
              <span aria-hidden="true">·</span>
              <span>Préparation au CEP</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-white">
              Entraînement & Quiz d'Excellence
            </h1>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Choisissez votre discipline (Éducation Sociale ou EST) puis progressez à travers les 4 étapes : 
              chaque étape contient <strong>20 questions</strong>. Réussissez avec au moins 12/20 (60%) pour débloquer l’étape suivante !
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3 bg-emerald-950/60 p-4 rounded-xl border border-emerald-700/50">
            <img
              src="/src/assets/images/badge_cep_excellence_1793991520418.jpg"
              alt="Médaille CEP Bénin"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full object-cover shadow-inner"
            />
            <div className="text-left text-xs">
              <div className="text-amber-300 font-bold uppercase tracking-wider">Candidat officiel</div>
              <div className="text-white font-semibold text-sm">{currentUser.name}</div>
              <div className="text-emerald-200/80">{currentUser.school}</div>
            </div>
          </div>
        </div>

        {/* SECTION DÉFI DU JOUR */}
        <div className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-emerald-500/10 border-2 border-amber-300/80 rounded-2xl p-5 md:p-6 mb-8 shadow-xs">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-extrabold bg-amber-500 text-slate-950 shadow-xs">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>DÉFI DU JOUR</span>
                </span>
                <span className="text-xs text-slate-500">· 5 questions aléatoires panachées ES & EST</span>
              </div>

              <h2 className="text-xl md:text-2xl font-bold font-display text-slate-900">
                Testez vos réflexes & gagnez vos points bonus quotidiens !
              </h2>

              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                Chaque jour, 5 questions express tirées au sort sur l'ensemble du programme pour entretenir votre série de travail et cumuler des points bonus.
              </p>

              {/* Bonus details */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-0.5">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>+10 pts par bonne réponse</span>
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-amber-600" />
                  <span>+20 pts super-bonus si 5/5 (jusqu'à +70 pts)</span>
                </span>
              </div>
            </div>

            {/* Streak & Score Indicators + Action Button */}
            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3 w-full lg:w-auto">
              <div className="flex items-center justify-between sm:justify-center gap-4 bg-white/95 p-3 rounded-xl border border-amber-200 text-xs shadow-xs">
                <div className="flex items-center gap-1.5 text-amber-700 font-bold">
                  <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span>Série : {userData.dailyChallenge?.streakDays || 0} jour(s)</span>
                </div>
                <span className="text-slate-300">|</span>
                <div className="flex items-center gap-1 text-emerald-800 font-bold font-mono">
                  <span>Bonus : +{userData.dailyChallenge?.totalBonusPoints || 0} pts</span>
                </div>
              </div>

              {userData.dailyChallenge?.completedToday ? (
                <div className="space-y-2">
                  <div className="p-2.5 bg-emerald-100/80 border border-emerald-300 rounded-xl text-center text-xs text-emerald-950 font-medium">
                    ✅ Défi du jour réussi : <strong>{userData.dailyChallenge.todayScore}/5</strong> (+{userData.dailyChallenge.todayBonus} pts)
                  </div>
                  <button
                    onClick={handleStartDailyChallenge}
                    className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Rejouer le défi du jour</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleStartDailyChallenge}
                  className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:from-amber-700 text-slate-950 font-extrabold text-xs md:text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Relever le Défi du Jour (5 questions)</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Discipline Tabs: ES vs EST */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="flex p-1 bg-slate-200/80 rounded-xl">
            <button
              onClick={() => setSelectedSubject('ES')}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                selectedSubject === 'ES'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <span>Éducation Sociale (ES)</span>
              <span className="text-xs opacity-80">(Histoire, Géo, Civisme, Morale)</span>
            </button>
            <button
              onClick={() => setSelectedSubject('EST')}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                selectedSubject === 'EST'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <span>Sciences & Tech (EST)</span>
              <span className="text-xs opacity-80">(Corps humain, Milieu, Matière, Outils)</span>
            </button>
          </div>

          <button
            onClick={() => onNavigateToLessons(selectedSubject)}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-4 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Réviser les leçons de {selectedSubject} d'abord</span>
          </button>
        </div>

        {/* Stage Progression Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {stagesList.map((stageKey, index) => {
            const config = STAGE_CONFIG[stageKey];
            const progress = currentSubjectProgress[stageKey];
            const isUnlocked = progress.unlocked;
            const isCompleted = progress.completed;

            return (
              <div
                key={stageKey}
                className={`relative bg-white rounded-xl border p-5 transition-all flex flex-col justify-between ${
                  isUnlocked
                    ? 'border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-300'
                    : 'border-slate-200/60 bg-slate-50/70 opacity-75'
                }`}
              >
                <div>
                  {/* Step indicator header */}
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-semibold text-slate-500">
                      Étape 0{index + 1}
                    </span>
                    {isCompleted ? (
                      <span className="text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Réussi ({progress.score}/20)</span>
                      </span>
                    ) : isUnlocked ? (
                      <span className="text-amber-600 font-medium">Disponible</span>
                    ) : (
                      <span className="text-slate-400 flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Verrouillé</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 font-display mb-1">
                    {config.label}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">{config.subtitle}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {config.description}
                  </p>

                  <div className="text-xs text-slate-500 space-y-1 mb-4 pt-2 border-t border-slate-100">
                    <div className="flex justify-between">
                      <span>Questions :</span>
                      <span className="font-semibold text-slate-700">20 questions</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Discipline :</span>
                      <span className="font-semibold text-slate-700">
                        {selectedSubject === 'ES' ? 'Histoire, Géo, Civisme, Morale' : 'Sciences, Santé, Matière, Tech'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Seuil d'accès suite :</span>
                      <span className="font-semibold text-emerald-700">12/20 (60%)</span>
                    </div>
                  </div>
                </div>

                <div>
                  {isUnlocked ? (
                    <button
                      onClick={() => handleStartStage(stageKey)}
                      className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <span>{isCompleted ? 'Rejouer pour progresser' : 'Commencer le quiz'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="w-full py-2 px-3 bg-slate-100 text-slate-400 font-medium text-xs rounded-lg text-center flex items-center justify-center gap-1.5 cursor-not-allowed">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Terminez l'étape précédente</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Motivational Banner Footer */}
        <div className="mt-10 p-5 bg-amber-50/80 rounded-xl border border-amber-200/80 flex items-start gap-4">
          <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs md:text-sm text-amber-900 leading-relaxed">
            <span className="font-bold">Conseil pour l'Excellence au CEP : </span>
            « Pour réussir avec mention au CEP, ne mémorisez pas par cœur sans comprendre. Lisez d'abord les explications après chaque réponse et notez les points clés dans votre cahier d'entraînement ! »
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: QUIZ RESULTS REVIEW SCREEN (When finished)
  // -------------------------------------------------------------
  if (quizFinished && completionResult) {
    const stageConf = STAGE_CONFIG[selectedStage];
    const percentage = Math.round((completionResult.score / completionResult.total) * 100);

    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
          {/* Result Header */}
          <div
            className={`p-6 md:p-8 text-white ${
              completionResult.isPass
                ? 'bg-gradient-to-br from-emerald-700 to-emerald-900'
                : 'bg-gradient-to-br from-slate-700 to-slate-900'
            }`}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-200 mb-1">
                  Bilan de l'étape · {selectedSubject}
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-bold">
                  {stageConf.label}
                </h2>
                <p className="text-xs md:text-sm text-emerald-100/90 mt-1">
                  Élève : <strong>{currentUser.name}</strong> · {currentUser.school}
                </p>
              </div>

              {/* Big Score Bubble */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center min-w-[140px]">
                <div className="text-3xl md:text-4xl font-extrabold tabular-nums font-mono">
                  {completionResult.score}/{completionResult.total}
                </div>
                <div className="text-xs font-semibold text-emerald-200 mt-0.5">
                  {percentage}% de réussite
                </div>
              </div>
            </div>
          </div>

          {/* Unlock Notification or Encouragement */}
          <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50">
            {completionResult.isPass ? (
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-900">
                      Félicitations, étape brillamment réussie !
                    </h4>
                    <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                      {completionResult.nextStageUnlocked ? (
                        <>
                          Bravo ! Vous avez atteint le seuil d'admission de 60%. L'<strong>Étape suivante</strong> est maintenant débloquée pour vous !
                        </>
                      ) : (
                        <>
                          Score remarquable ! Vous consolidez votre rang parmi l'élite des candidats au CEP du Bénin.
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {completionResult.nextStageUnlocked && completionResult.nextStageId && (
                  <button
                    onClick={handleNextStageTransition}
                    className="w-full py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Passer immédiatement à l'étape suivante : {STAGE_CONFIG[completionResult.nextStageId].label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-amber-900">
                    Courage ! Il faut au moins 12/20 pour débloquer l'étape suivante.
                  </h4>
                  <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                    « L'échec n'est qu'une leçon déguisée. Examinez attentivement les explications ci-dessous et recommencez le quiz pour atteindre l'excellence ! »
                  </p>
                </div>
              </div>
            )}

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <button
                onClick={() => handleStartStage(selectedStage)}
                className="py-2 px-4 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Recommencer cette étape</span>
              </button>
              <button
                onClick={() => setSelectedStage(null)}
                className="py-2 px-4 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
              >
                Retour aux étapes du quiz
              </button>
              <button
                onClick={() => onNavigateToLessons(selectedSubject)}
                className="py-2 px-4 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1.5 ml-auto"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Consulter le cours</span>
              </button>
            </div>
          </div>

          {/* Detailed Question Review Accordion */}
          <div className="p-6 md:p-8">
            <h3 className="text-base font-bold text-slate-900 mb-4 font-display">
              Corrigé détaillé des 20 questions de l'épreuve
            </h3>

            <div className="space-y-4">
              {currentStageQuestions.map((q, idx) => {
                const studentAns = userAnswers[idx];
                const isCorrect = studentAns === q.correctAnswer;

                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl border text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : studentAns === undefined
                        ? 'border-slate-200 bg-slate-50'
                        : 'border-rose-200 bg-rose-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-700">Question {idx + 1}</span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500 font-medium">{q.subCategory}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {isCorrect ? (
                          <span className="text-emerald-700 font-semibold flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Correct (+1 pt)</span>
                          </span>
                        ) : (
                          <span className="text-rose-700 font-semibold flex items-center gap-1">
                            <XCircle className="w-4 h-4" />
                            <span>Incorrect (0 pt)</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="font-semibold text-slate-900 text-sm mb-3">{q.question}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                      {q.options.map((opt, oIdx) => {
                        const isThisCorrect = oIdx === q.correctAnswer;
                        const isStudentChoice = oIdx === studentAns;

                        let optClass = 'bg-white border-slate-200 text-slate-700';
                        if (isThisCorrect) {
                          optClass = 'bg-emerald-100/70 border-emerald-400 text-emerald-900 font-bold';
                        } else if (isStudentChoice && !isThisCorrect) {
                          optClass = 'bg-rose-100/70 border-rose-300 text-rose-900 line-through';
                        }

                        return (
                          <div
                            key={oIdx}
                            className={`p-2.5 rounded-lg border text-xs flex items-center gap-2 ${optClass}`}
                          >
                            <span className="font-mono font-bold text-[11px] opacity-70">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-3 bg-white/80 rounded-lg border border-slate-200/80 text-xs text-slate-700 space-y-1">
                      <div className="font-semibold text-emerald-800 flex items-center gap-1">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Explication pédagogique pour le CEP :</span>
                      </div>
                      <p>{q.explanation}</p>
                      {q.cepTip && (
                        <p className="text-slate-500 italic pt-1">
                          <strong>Astuce examen :</strong> {q.cepTip}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: ACTIVE QUIZ PLAYER (During question 1 to 20)
  // -------------------------------------------------------------
  const currentQ = currentStageQuestions[currentQuestionIndex];
  const stageConf = STAGE_CONFIG[selectedStage];
  const isBookmarked = userData.bookmarks.includes(currentQ?.id);

  if (!currentQ) {
    return (
      <div className="max-w-md mx-auto p-8 text-center">
        <p className="text-sm text-slate-600">Chargement des questions du quiz...</p>
        <button
          onClick={() => setSelectedStage(null)}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs"
        >
          Retour
        </button>
      </div>
    );
  }

  const hasAnsweredCurrent = userAnswers[currentQuestionIndex] !== undefined;
  const currentAnswer = userAnswers[currentQuestionIndex] ?? selectedOption;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Top Header Bar with Progress */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
        <button
          onClick={() => setSelectedStage(null)}
          className="hover:text-slate-900 transition-colors flex items-center gap-1 font-medium"
        >
          <span>← Quitter le quiz</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200">
            <button
              onClick={() => setQuizMode('study')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                quizMode === 'study'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mode Entraînement
            </button>
            <button
              onClick={() => setQuizMode('exam')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                quizMode === 'exam'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mode Examen
            </button>
          </div>

          <button
            onClick={() => handleToggleBookmark(currentQ.id)}
            title="Mémoriser cette question pour révision"
            className={`p-1.5 rounded-lg border transition-colors ${
              isBookmarked
                ? 'bg-amber-50 border-amber-300 text-amber-600'
                : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar & Counter */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-5 shadow-sm">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-700 font-bold">{selectedSubject}</span>
            <span className="text-slate-300">·</span>
            <span>{stageConf.label}</span>
          </div>
          <span className="font-mono tabular-nums text-slate-900">
            Question {currentQuestionIndex + 1} / {currentStageQuestions.length}
          </span>
        </div>

        {/* Progress track */}
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${((currentQuestionIndex + 1) / currentStageQuestions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 mb-5">
        {/* Category tag */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
            {currentQ.subCategory}
          </span>
          <span aria-hidden="true">·</span>
          <span>Question à choix multiples</span>
        </div>

        <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-6 leading-relaxed">
          {currentQ.question}
        </h2>

        {/* 4 Choices */}
        <div className="space-y-3">
          {currentQ.options.map((option, optIdx) => {
            const isChosen = currentAnswer === optIdx;
            const isCorrect = optIdx === currentQ.correctAnswer;

            let buttonClass = 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200';

            if (quizMode === 'study' && showExplanation) {
              if (isCorrect) {
                buttonClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-1 ring-emerald-500';
              } else if (isChosen && !isCorrect) {
                buttonClass = 'bg-rose-50 border-rose-400 text-rose-950 line-through';
              }
            } else if (isChosen) {
              buttonClass = 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold ring-1 ring-emerald-600';
            }

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => handleSelectOption(optIdx)}
                className={`w-full text-left p-4 rounded-xl border text-sm transition-all flex items-center justify-between gap-3 ${buttonClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-xs shrink-0 text-slate-600 shadow-xs">
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="leading-snug">{option}</span>
                </div>

                {quizMode === 'study' && showExplanation && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {quizMode === 'study' && showExplanation && isChosen && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Explanation in Study Mode */}
        {quizMode === 'study' && showExplanation && (
          <div className="mt-6 p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-slate-800 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900">
              <HelpCircle className="w-4 h-4 text-emerald-700" />
              <span>Pourquoi cette réponse ? (Explication pour le CEP)</span>
            </div>
            <p className="leading-relaxed">{currentQ.explanation}</p>
            {currentQ.cepTip && (
              <div className="pt-2 border-t border-emerald-200/60 text-emerald-900 font-medium">
                💡 <strong>Repère essentiel :</strong> {currentQ.cepTip}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Motivational Quote pill */}
      <div className="bg-slate-50 rounded-xl border border-slate-200/80 p-3 mb-6 text-xs text-slate-600 flex items-center gap-2">
        <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
        <span className="italic truncate">« {currentQuote.quote} »</span>
        <span className="text-slate-400 shrink-0">· {currentQuote.author}</span>
      </div>

      {/* Navigation Controls between questions */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePreviousQuestion}
          disabled={currentQuestionIndex === 0}
          className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white border border-slate-300 rounded-lg transition-colors"
        >
          ← Question précédente
        </button>

        <button
          onClick={handleNextQuestion}
          disabled={currentAnswer === null}
          className="px-6 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50 disabled:hover:bg-emerald-600 rounded-lg shadow-sm transition-colors flex items-center gap-2"
        >
          <span>
            {currentQuestionIndex + 1 === currentStageQuestions.length
              ? 'Terminer et voir mon résultat'
              : 'Question suivante'}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
