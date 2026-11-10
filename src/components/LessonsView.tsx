import React, { useState } from 'react';
import { SubjectId, Lesson } from '../types';
import { LESSONS_DATA } from '../data/lessonsData';
import { BookOpen, Search, Sparkles, CheckCircle2, ChevronDown, ChevronUp, Layers, HelpCircle } from 'lucide-react';

interface LessonsViewProps {
  initialSubject: SubjectId;
  onLaunchQuiz: (subject: SubjectId) => void;
}

export const LessonsView: React.FC<LessonsViewProps> = ({
  initialSubject,
  onLaunchQuiz,
}) => {
  const [currentSubject, setCurrentSubject] = useState<SubjectId>(initialSubject);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'lessons' | 'flashcards'>('lessons');

  // Filter lessons
  const filteredLessons = LESSONS_DATA.filter((lesson) => {
    if (lesson.subject !== currentSubject) return false;
    if (selectedSubCategory !== 'all' && lesson.subCategory !== selectedSubCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = lesson.title.toLowerCase().includes(q);
      const matchTheme = lesson.theme.toLowerCase().includes(q);
      const matchOverview = lesson.overview.toLowerCase().includes(q);
      return matchTitle || matchTheme || matchOverview;
    }
    return true;
  });

  const subCategories = currentSubject === 'ES'
    ? ['Histoire', 'Géographie', 'Civisme', 'Morale', 'Code de la route']
    : [
        'Alimentation & Digestion',
        'Circuit électrique',
        'Machines simples',
        'Les premiers hommes',
        'Énergie autour de nous',
        'Corps humain & Santé',
      ];

  const illustrationSrc =
    currentSubject === 'ES'
      ? '/src/assets/images/illustration_es_benin_1793991519500.jpg'
      : '/src/assets/images/illustration_est_science_1793991520345.jpg';

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero section with illustrative textbook artwork */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm mb-8 flex flex-col md:flex-row items-stretch">
        <div className="md:w-7/12 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 mb-3">
              <span>Programme Officiel CM2 · Bénin</span>
              <span aria-hidden="true">·</span>
              <span>Situations d'Apprentissage (SA)</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900 mb-3">
              {currentSubject === 'ES'
                ? 'Éducation Sociale (ES) : Histoire, Géographie, Civisme & Morale'
                : 'Éducation Scientifique et Technologique (EST)'}
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Retrouvez toutes les notions clés, les dates historiques incontournables, les repères géographiques du Bénin, les schémas du corps humain et les circuits technologiques pour aborder l'examen du CEP en toute sérénité.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => onLaunchQuiz(currentSubject)}
              className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-sm transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Tester mes connaissances sur ces leçons</span>
            </button>
            <div className="text-xs text-slate-500">
              4 étapes progressives de 20 questions chacune
            </div>
          </div>
        </div>

        {/* Visual Slot with Domain Textbook Image */}
        <div className="md:w-5/12 bg-slate-100 relative min-h-[220px]">
          <img
            src={illustrationSrc}
            alt={currentSubject === 'ES' ? 'Histoire et Géographie du Bénin' : 'Sciences et Technologies'}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex items-end p-4">
            <span className="text-white text-xs font-medium bg-slate-900/80 px-2.5 py-1 rounded-md backdrop-blur-xs">
              {currentSubject === 'ES' ? 'Patrimoine & Territoire béninois' : 'Biologie, Matière & Technologie'}
            </span>
          </div>
        </div>
      </div>

      {/* Subject and Navigation Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
        {/* Toggle Subject */}
        <div className="flex p-1 bg-slate-200/80 rounded-xl">
          <button
            onClick={() => {
              setCurrentSubject('ES');
              setSelectedSubCategory('all');
            }}
            className={`px-5 py-2 text-xs md:text-sm font-semibold rounded-lg transition-all ${
              currentSubject === 'ES'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Éducation Sociale (ES)
          </button>
          <button
            onClick={() => {
              setCurrentSubject('EST');
              setSelectedSubCategory('all');
            }}
            className={`px-5 py-2 text-xs md:text-sm font-semibold rounded-lg transition-all ${
              currentSubject === 'EST'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Sciences & Tech (EST)
          </button>
        </div>

        {/* View Mode: Lessons vs Flashcards */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('lessons')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'lessons'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Fiches de cours</span>
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'flashcards'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Flashcards Révision Rapide</span>
          </button>
        </div>
      </div>

      {/* Subcategory interactive filter buttons */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          onClick={() => setSelectedSubCategory('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
            selectedSubCategory === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Toutes les disciplines ({filteredLessons.length})
        </button>
        {subCategories.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubCategory(sub)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              selectedSubCategory === sub
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {sub}
          </button>
        ))}

        {/* Search input */}
        <div className="relative ml-auto w-full sm:w-64 mt-2 sm:mt-0">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une notion (ex: Béhanzin, poulie, Ouémé...)"
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* CONTENT TAB 1: LESSONS ACCORDIONS */}
      {activeTab === 'lessons' ? (
        <div className="space-y-4">
          {filteredLessons.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-xl border border-slate-200">
              <p className="text-sm text-slate-500">Aucune leçon ne correspond à votre recherche.</p>
            </div>
          ) : (
            filteredLessons.map((lesson) => {
              const isExpanded = expandedLessonId === lesson.id;

              return (
                <div
                  key={lesson.id}
                  className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden transition-all"
                >
                  {/* Card Header / Click to expand */}
                  <div
                    onClick={() => setExpandedLessonId(isExpanded ? null : lesson.id)}
                    className="p-5 cursor-pointer hover:bg-slate-50/70 transition-colors flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                          {lesson.saNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-700">{lesson.subCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lesson.theme}</span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 font-display">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2">{lesson.overview}</p>
                    </div>

                    <button
                      type="button"
                      className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 shrink-0"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="p-6 border-t border-slate-100 bg-slate-50/40 space-y-6">
                      {lesson.sections.map((section, sIdx) => (
                        <div key={sIdx} className="bg-white p-5 rounded-xl border border-slate-200">
                          <h4 className="text-sm font-bold text-slate-900 mb-2 font-display">
                            {section.title}
                          </h4>
                          <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line mb-4">
                            {section.content}
                          </div>

                          {/* Key Points to Memorize */}
                          <div className="p-3 bg-emerald-50/50 rounded-lg border border-emerald-200/60 mb-3">
                            <div className="text-xs font-bold text-emerald-900 mb-1.5 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Points clés à retenir pour le CEP :</span>
                            </div>
                            <ul className="list-disc list-inside space-y-1 text-xs text-slate-700">
                              {section.keyPoints.map((kp, kpIdx) => (
                                <li key={kpIdx}>{kp}</li>
                              ))}
                            </ul>
                          </div>

                          {section.cepTips && (
                            <div className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                              💡 <strong>Astuce examen CEP :</strong> {section.cepTips}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* CONTENT TAB 2: FLASHCARDS INTERACTIVE DECK */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLessons.flatMap((l) =>
            l.flashcards.map((fc, fIdx) => (
              <FlashcardItem
                key={`${l.id}_fc_${fIdx}`}
                category={l.subCategory}
                question={fc.question}
                answer={fc.answer}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};

// Interactive Flashcard sub-component
const FlashcardItem: React.FC<{ category: string; question: string; answer: string }> = ({
  category,
  question,
  answer,
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer min-h-[170px] flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span className="font-medium text-emerald-800">{category}</span>
          <span className="text-[11px] text-slate-400">
            {flipped ? 'Cliquer pour masquer' : 'Cliquer pour voir la réponse'}
          </span>
        </div>

        <p className="text-xs font-bold text-slate-900 mb-3">{question}</p>
      </div>

      {flipped ? (
        <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-950 font-medium">
          <span className="block text-[10px] uppercase font-bold text-emerald-700 tracking-wider mb-0.5">
            Réponse officielle :
          </span>
          {answer}
        </div>
      ) : (
        <div className="text-xs text-slate-400 italic flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Touchez pour révéler la réponse...</span>
        </div>
      )}
    </div>
  );
};
