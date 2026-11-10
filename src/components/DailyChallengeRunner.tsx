import React, { useState } from 'react';
import { QuizQuestion, UserProfile } from '../types';
import confetti from 'canvas-confetti';
import {
  Zap,
  Flame,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  RotateCcw,
  Trophy,
  ArrowRight,
  Star
} from 'lucide-react';

interface DailyChallengeRunnerProps {
  currentUser: UserProfile;
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => {
    bonusWon: number;
    streak: number;
    newTotalBonus: number;
  };
  onClose: () => void;
  playBeep: (isSuccess: boolean) => void;
}

export const DailyChallengeRunner: React.FC<DailyChallengeRunnerProps> = ({
  currentUser,
  questions,
  onComplete,
  onClose,
  playBeep,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    total: number;
    bonusWon: number;
    streak: number;
    newTotalBonus: number;
  } | null>(null);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optIdx: number) => {
    if (showExplanation) return;
    setSelectedOption(optIdx);
    setShowExplanation(true);
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: optIdx,
    }));

    const isCorrect = optIdx === currentQ.correctAnswer;
    playBeep(isCorrect);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setSelectedOption(userAnswers[nextIdx] ?? null);
      setShowExplanation(userAnswers[nextIdx] !== undefined);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    let finalScore = 0;
    const finalAnswers = { ...userAnswers };
    if (selectedOption !== null) {
      finalAnswers[currentIndex] = selectedOption;
    }

    questions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctAnswer) {
        finalScore += 1;
      }
    });

    const completion = onComplete(finalScore, questions.length);
    setResult({
      score: finalScore,
      total: questions.length,
      bonusWon: completion.bonusWon,
      streak: completion.streak,
      newTotalBonus: completion.newTotalBonus,
    });
    setIsFinished(true);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#3b82f6', '#ec4899'],
      });
    } catch (e) {
      console.log(e);
    }
  };

  // -------------------------------------------------------------
  // RENDER: FINISHED RESULTS VIEW
  // -------------------------------------------------------------
  if (isFinished && result) {
    const isPerfect = result.score === result.total;

    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl border-2 border-amber-300 shadow-lg overflow-hidden">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-emerald-700 p-6 md:p-8 text-slate-950">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/20 text-slate-950 text-xs font-extrabold uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>DÉFI DU JOUR TERMINÉ</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white">
                  {isPerfect ? 'Sans-Faute Magistral !' : 'Défi Quotidien Relevé !'}
                </h2>
                <p className="text-xs text-amber-100">
                  Élève : <strong>{currentUser.name}</strong> · {currentUser.school}
                </p>
              </div>

              {/* Score pill */}
              <div className="bg-white/95 rounded-2xl p-4 text-center min-w-[140px] shadow-sm">
                <div className="text-3xl font-extrabold text-slate-900 font-mono">
                  {result.score} / {result.total}
                </div>
                <div className="text-xs font-bold text-amber-600 mt-0.5 flex items-center justify-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>+{result.bonusWon} pts bonus</span>
                </div>
              </div>
            </div>
          </div>

          {/* Rewards & Streak Breakdown */}
          <div className="p-6 md:p-8 bg-amber-50/50 border-b border-amber-100 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-center">
                <div className="text-[11px] font-semibold text-slate-500">Points bonus gagnés</div>
                <div className="text-xl font-extrabold text-amber-600 font-mono mt-0.5">
                  +{result.bonusWon} pts
                </div>
                {isPerfect && (
                  <div className="text-[10px] text-emerald-700 font-semibold mt-0.5">
                    (Inclus +20 pts super-bonus 5/5)
                  </div>
                )}
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-center">
                <div className="text-[11px] font-semibold text-slate-500">Série consécutive</div>
                <div className="text-xl font-extrabold text-rose-600 font-mono mt-0.5 flex items-center justify-center gap-1">
                  <Flame className="w-4 h-4 fill-rose-500 text-rose-500" />
                  <span>{result.streak} jour{result.streak > 1 ? 's' : ''}</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Flamme active</div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-center">
                <div className="text-[11px] font-semibold text-slate-500">Total bonus cumulé</div>
                <div className="text-xl font-extrabold text-emerald-700 font-mono mt-0.5">
                  +{result.newTotalBonus} pts
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Sur votre profil</div>
              </div>
            </div>

            <p className="text-xs text-amber-900 leading-relaxed text-center sm:text-left">
              « Félicitations ! Votre régularité est la clé de la réussite au CEP. Chaque jour passé à réviser 5 questions forge votre automatisme et votre confiance pour le jour J ! »
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              <button
                onClick={onClose}
                className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2"
              >
                <span>Retour aux Quiz du CEP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Review of the 5 Questions */}
          <div className="p-6 md:p-8 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 font-display">
              Corrigé express des 5 questions du jour
            </h3>

            <div className="space-y-3">
              {questions.map((q, idx) => {
                const userChoice = userAnswers[idx];
                const isCorrect = userChoice === q.correctAnswer;

                return (
                  <div
                    key={q.id}
                    className={`p-3.5 rounded-xl border text-xs ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-rose-200 bg-rose-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-slate-500 mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">Q{idx + 1}</span>
                        <span>·</span>
                        <span className="font-medium text-emerald-800">{q.subject} ({q.subCategory})</span>
                      </div>
                      {isCorrect ? (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>+10 pts</span>
                        </span>
                      ) : (
                        <span className="text-rose-700 font-bold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>0 pt</span>
                        </span>
                      )}
                    </div>

                    <p className="font-semibold text-slate-900 mb-2">{q.question}</p>

                    <div className="p-2 bg-white/90 rounded-lg border border-slate-200 text-slate-700 space-y-1">
                      <div>
                        <strong>Bonne réponse :</strong> {q.options[q.correctAnswer]}
                      </div>
                      <p className="text-[11px] text-slate-600">{q.explanation}</p>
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
  // RENDER: ACTIVE PLAYER (Questions 1 to 5)
  // -------------------------------------------------------------
  if (!currentQ) return null;

  const currentAnswer = userAnswers[currentIndex] ?? selectedOption;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Top Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
        <button
          onClick={onClose}
          className="hover:text-slate-900 transition-colors font-medium flex items-center gap-1"
        >
          <span>✕ Quitter le défi</span>
        </button>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-500 text-slate-950 font-extrabold text-[11px] rounded-full shadow-xs">
          <Zap className="w-3 h-3 fill-current" />
          <span>DÉFI DU JOUR · 5 QUESTIONS FLASH</span>
        </div>
      </div>

      {/* Progress & Bonus Indicator */}
      <div className="bg-white rounded-xl border border-amber-200 p-4 mb-5 shadow-xs">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-800 font-bold">{currentQ.subject}</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-600">{currentQ.subCategory}</span>
          </div>
          <span className="font-mono tabular-nums text-amber-700 font-bold">
            Question {currentIndex + 1} / {questions.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-amber-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm mb-5">
        <div className="text-xs text-amber-700 font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-amber-500" />
          <span>Objectif +10 points bonus</span>
        </div>

        <h2 className="text-base md:text-lg font-bold text-slate-900 mb-6 leading-relaxed">
          {currentQ.question}
        </h2>

        {/* Choices */}
        <div className="space-y-3">
          {currentQ.options.map((opt, optIdx) => {
            const isChosen = currentAnswer === optIdx;
            const isCorrect = optIdx === currentQ.correctAnswer;

            let buttonClass = 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200';

            if (showExplanation) {
              if (isCorrect) {
                buttonClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-1 ring-emerald-500';
              } else if (isChosen && !isCorrect) {
                buttonClass = 'bg-rose-50 border-rose-400 text-rose-950 line-through';
              }
            } else if (isChosen) {
              buttonClass = 'bg-amber-50 border-amber-600 text-amber-950 font-bold ring-1 ring-amber-600';
            }

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => handleSelectOption(optIdx)}
                className={`w-full text-left p-3.5 rounded-xl border text-xs md:text-sm transition-all flex items-center justify-between gap-3 ${buttonClass}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-xs shrink-0 text-slate-600 shadow-xs">
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </div>

                {showExplanation && isCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                {showExplanation && isChosen && !isCorrect && (
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation when selected */}
        {showExplanation && (
          <div className="mt-5 p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-slate-800 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-amber-900">
              <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>Pourquoi cette réponse ?</span>
            </div>
            <p className="leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}
      </div>

      {/* Next Button */}
      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={currentAnswer === null}
          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 disabled:opacity-40 disabled:hover:bg-amber-500 text-slate-950 font-extrabold text-xs md:text-sm rounded-xl shadow-xs transition-colors flex items-center gap-2"
        >
          <span>
            {currentIndex + 1 === questions.length ? 'Valider et empocher les bonus' : 'Question suivante'}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
