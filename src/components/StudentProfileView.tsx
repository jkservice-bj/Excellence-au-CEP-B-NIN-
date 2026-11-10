import React, { useState } from 'react';
import { UserProfile, UserDataStore, SubjectId, StageId } from '../types';
import { STAGE_CONFIG } from '../data/motivations';
import { ES_QUIZ_QUESTIONS } from '../data/esQuizData';
import { EST_QUIZ_QUESTIONS } from '../data/estQuizData';
import {
  Award,
  CheckCircle2,
  Printer,
  School,
  MapPin,
  Calendar,
  Bookmark,
  Share2,
  Lock,
  Flame,
  Zap,
  Star,
  Cloud,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { storageService } from '../services/storageService';

interface StudentProfileViewProps {
  currentUser: UserProfile;
  userData: UserDataStore;
  onLaunchQuizStage: (subject: SubjectId, stage: StageId) => void;
}

export const StudentProfileView: React.FC<StudentProfileViewProps> = ({
  currentUser,
  userData,
  onLaunchQuizStage,
}) => {
  const [showCertificate, setShowCertificate] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const handleSyncCloud = async () => {
    setIsSyncing(true);
    setSyncMessage(null);
    try {
      storageService.saveUserData(currentUser.id, userData);
      await storageService.syncWithFirestore(currentUser.id);
      setSyncMessage('Synchronisé avec succès !');
    } catch {
      setSyncMessage('Sauvegarde locale effectuée.');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncMessage(null), 3000);
    }
  };

  // Calculate statistics
  const stages: StageId[] = ['debutant', 'moyen', 'excellent', 'tres_excellent'];

  const esCompletedCount = stages.filter((s) => userData.progress.ES[s].completed).length;
  const estCompletedCount = stages.filter((s) => userData.progress.EST[s].completed).length;

  const totalScoreES = stages.reduce((acc, s) => acc + userData.progress.ES[s].score, 0);
  const totalScoreEST = stages.reduce((acc, s) => acc + userData.progress.EST[s].score, 0);

  const totalPossible = (esCompletedCount + estCompletedCount) * 20 || 1;
  const overallPercentage = Math.round(((totalScoreES + totalScoreEST) / totalPossible) * 100);

  // All bookmarked questions
  const allQuestions = [...ES_QUIZ_QUESTIONS, ...EST_QUIZ_QUESTIONS];
  const bookmarkedQuestions = allQuestions.filter((q) => userData.bookmarks.includes(q.id));

  const isEligibleForCertificate = esCompletedCount >= 2 || estCompletedCount >= 2;

  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Student Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm mb-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white flex items-center justify-center font-display font-black text-2xl shadow-sm shrink-0">
            {currentUser.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .substring(0, 2)
              .toUpperCase()}
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              <span>Candidat Officiel au CEP Bénin</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 font-display">
              {currentUser.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <School className="w-3.5 h-3.5 text-slate-400" />
                {currentUser.school}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {currentUser.department}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Inscrit le {new Date(currentUser.createdAt).toLocaleDateString('fr-FR')}
              </span>
            </div>
          </div>
        </div>

        {/* Actions Area: Certificate & Cloud Sync */}
        <div className="shrink-0 flex flex-col sm:flex-row md:flex-col items-center md:items-end gap-2.5">
          <button
            onClick={() => setShowCertificate(true)}
            className="py-2.5 px-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer w-full justify-center"
          >
            <Award className="w-4 h-4" />
            <span>Mon Attestation d'Excellence CEP</span>
          </button>

          <button
            onClick={handleSyncCloud}
            disabled={isSyncing}
            className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer w-full justify-center disabled:opacity-60"
            title="Sauvegarde sécurisée dans Firestore"
          >
            <Cloud className="w-3.5 h-3.5 text-emerald-600" />
            <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin text-emerald-600' : 'text-slate-400'}`} />
            <span>{isSyncing ? 'Synchronisation...' : syncMessage || 'Sauvegarder dans le Cloud'}</span>
          </button>
        </div>
      </div>

      {/* Stats Summary Bento Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs text-slate-500 font-medium">Étapes ES validées</div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">
            {esCompletedCount} / 4
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1">
            Total : {totalScoreES} pts
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs text-slate-500 font-medium">Étapes EST validées</div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">
            {estCompletedCount} / 4
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1">
            Total : {totalScoreEST} pts
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs text-slate-500 font-medium">Moyenne de réussite</div>
          <div className="text-2xl font-extrabold text-emerald-700 font-mono mt-1">
            {totalPossible > 1 ? `${overallPercentage}%` : '—'}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Seuil CEP : 60%</div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs text-slate-500 font-medium">Questions sauvegardées</div>
          <div className="text-2xl font-extrabold text-slate-700 font-mono mt-1">
            {userData.bookmarks.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">À réviser avant l'examen</div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100/60 rounded-xl border border-amber-300/80 p-4 shadow-xs col-span-2 sm:col-span-1">
          <div className="text-xs text-amber-900 font-bold flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Défi du jour</span>
          </div>
          <div className="text-2xl font-extrabold text-amber-900 font-mono mt-1">
            {userData.dailyChallenge?.streakDays || 0} j
          </div>
          <div className="text-[11px] text-amber-700 font-bold mt-1">
            +{userData.dailyChallenge?.totalBonusPoints || 0} pts bonus
          </div>
        </div>
      </div>

      {/* Progress Cards per Subject */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* ES Progression */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 font-display">
              Éducation Sociale (ES)
            </h3>
            <span className="text-xs font-semibold text-emerald-700">
              {esCompletedCount} / 4 étapes
            </span>
          </div>

          <div className="space-y-3">
            {stages.map((stg) => {
              const conf = STAGE_CONFIG[stg];
              const prog = userData.progress.ES[stg];

              return (
                <div
                  key={stg}
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/60 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    {prog.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : prog.unlocked ? (
                      <div className="w-4 h-4 rounded-full border-2 border-amber-500 shrink-0" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <div>
                      <div className="font-semibold text-slate-800">{conf.label}</div>
                      <div className="text-[11px] text-slate-500">{conf.badge}</div>
                    </div>
                  </div>

                  <div>
                    {prog.completed ? (
                      <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {prog.score} / 20 ({prog.percentage}%)
                      </span>
                    ) : prog.unlocked ? (
                      <button
                        onClick={() => onLaunchQuizStage('ES', stg)}
                        className="text-xs text-emerald-700 font-semibold hover:underline"
                      >
                        S'exercer →
                      </button>
                    ) : (
                      <span className="text-slate-400">Verrouillé</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* EST Progression */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 font-display">
              Sciences & Technologie (EST)
            </h3>
            <span className="text-xs font-semibold text-emerald-700">
              {estCompletedCount} / 4 étapes
            </span>
          </div>

          <div className="space-y-3">
            {stages.map((stg) => {
              const conf = STAGE_CONFIG[stg];
              const prog = userData.progress.EST[stg];

              return (
                <div
                  key={stg}
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/60 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    {prog.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : prog.unlocked ? (
                      <div className="w-4 h-4 rounded-full border-2 border-amber-500 shrink-0" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <div>
                      <div className="font-semibold text-slate-800">{conf.label}</div>
                      <div className="text-[11px] text-slate-500">{conf.badge}</div>
                    </div>
                  </div>

                  <div>
                    {prog.completed ? (
                      <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {prog.score} / 20 ({prog.percentage}%)
                      </span>
                    ) : prog.unlocked ? (
                      <button
                        onClick={() => onLaunchQuizStage('EST', stg)}
                        className="text-xs text-emerald-700 font-semibold hover:underline"
                      >
                        S'exercer →
                      </button>
                    ) : (
                      <span className="text-slate-400">Verrouillé</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bookmarked Questions Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 font-display mb-3 flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-amber-500" />
          <span>Mes questions enregistrées pour révision ({bookmarkedQuestions.length})</span>
        </h3>

        {bookmarkedQuestions.length === 0 ? (
          <p className="text-xs text-slate-500 italic">
            Vous n'avez pas encore enregistré de questions. Cliquez sur l'icône marque-page lors des quiz pour les retrouver ici.
          </p>
        ) : (
          <div className="space-y-3">
            {bookmarkedQuestions.map((q) => (
              <div
                key={q.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs space-y-1.5"
              >
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="font-bold text-emerald-800">{q.subject}</span>
                  <span>·</span>
                  <span>{q.subCategory}</span>
                </div>
                <p className="font-semibold text-slate-900">{q.question}</p>
                <div className="p-2 bg-emerald-50/70 rounded text-emerald-950 font-medium">
                  <strong>Bonne réponse :</strong> {q.options[q.correctAnswer]}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PRINTABLE ATTESTATION D'EXCELLENCE MODAL */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border-4 border-amber-300 p-8 md:p-12 relative my-8">
            <button
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 font-bold text-sm p-2"
            >
              ✕ Fermer
            </button>

            {/* Certificate Header with Benin Identity */}
            <div className="text-center space-y-2 border-b-2 border-amber-200 pb-6 mb-6">
              <div className="text-xs uppercase tracking-widest font-bold text-slate-600">
                RÉPUBLIQUE DU BÉNIN
              </div>
              <div className="text-[11px] text-slate-500">
                Ministère des Enseignements Maternel et Primaire
              </div>
              <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                Excellence au CEP Bénin · Session 2026
              </div>

              <div className="py-2">
                <img
                  src="/src/assets/images/badge_cep_excellence_1793991520418.jpg"
                  alt="Médaille d'Excellence CEP"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 mx-auto rounded-full shadow-md border-2 border-amber-300"
                />
              </div>

              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 tracking-tight">
                ATTESTATION D'EXCELLENCE SCOLAIRE
              </h2>
              <p className="text-xs text-slate-600 italic">
                Décernée au mérite républicain pour l'assiduité et la maîtrise des compétences du CM2
              </p>
            </div>

            {/* Certificate Body */}
            <div className="text-center space-y-4 text-sm text-slate-800 leading-relaxed my-6">
              <p>Il est solennellement certifié que l'élève :</p>
              <div className="text-2xl md:text-3xl font-extrabold font-display text-emerald-800 border-b border-dotted border-slate-300 pb-2 inline-block px-8">
                {currentUser.name}
              </div>

              <p className="text-xs text-slate-600">
                Inscrit(e) à l'établissement : <strong>{currentUser.school}</strong>
                <br />
                Département : <strong>{currentUser.department}</strong>
              </p>

              <p className="text-xs max-w-lg mx-auto text-slate-700">
                A validé avec succès les parcours d'entraînement intensif en <strong>Éducation Sociale</strong> (Histoire, Géographie, Civisme, Morale) et <strong>Éducation Scientifique et Technologique</strong> en vue de réussir avec mention au Certificat d'Études Primaires (CEP).
              </p>
            </div>

            {/* Signature & Seal Area */}
            <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <div className="text-left">
                <div className="font-semibold text-slate-800">Le Comité Pédagogique</div>
                <div className="text-[11px] text-slate-500 italic">Plateforme Excellence CEP Bénin</div>
                <div className="text-[10px] text-slate-400 mt-2 font-mono">
                  Réf : CEP-BJ-{currentUser.id.substring(currentUser.id.length - 6).toUpperCase()}
                </div>
              </div>

              <div className="text-right">
                <div className="font-semibold text-slate-800">Fait à Cotonou, Bénin</div>
                <div className="text-[11px] text-slate-500">
                  Le {new Date().toLocaleDateString('fr-FR')}
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mt-2">
                  Devise : Fraternité - Justice - Travail
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex items-center justify-center gap-3 print:hidden">
              <button
                onClick={handlePrintCertificate}
                className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimer l'Attestation</span>
              </button>
              <button
                onClick={() => setShowCertificate(false)}
                className="py-2.5 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
