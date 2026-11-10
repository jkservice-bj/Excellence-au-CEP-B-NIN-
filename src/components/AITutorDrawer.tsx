import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, MessageSquare, BookOpen, GraduationCap } from 'lucide-react';

interface AITutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_QUESTIONS = [
  'Explique-moi la symbolique de la jarre trouée du roi Guézo.',
  'Pourquoi dit-on que la chauve-souris est un mammifère vivipare ?',
  'Quels sont les 12 départements du Bénin et leurs chefs-lieux ?',
  'Comment fonctionne un circuit électrique avec un interrupteur ?',
  'Quelles sont les causes de la révolte de Bio Guéra en 1916 ?',
];

export const AITutorDrawer: React.FC<AITutorDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'tutor'; text: string }>>([
    {
      sender: 'tutor',
      text: "Bonjour champion(ne) ! Je suis Maître Bio, ton répétiteur pour le CM2 au Bénin. Une notion d'Histoire, de Géographie, de Civisme ou de Sciences (EST) te semble difficile ? Pose-moi ta question !",
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText || inputQuery).trim();
    if (!textToSend || isLoading) return;

    setInputQuery('');
    setMessages((prev) => [...prev, { sender: 'user', text: textToSend }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: textToSend,
          subject: 'Programme CM2 Bénin (ES et EST)',
          studentLevel: 'CM2 / Candidat CEP',
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la réponse du tuteur.');
      }

      setMessages((prev) => [...prev, { sender: 'tutor', text: data.answer }]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'tutor',
          text: "Désolé petit champion, je n'ai pas pu joindre les annales à cet instant. Révise les fiches de cours dans l'onglet Leçons !",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-white shadow-2xl border-l border-slate-200 flex flex-col">
      {/* Drawer Header */}
      <div className="p-4 bg-emerald-800 text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-display">Maître Bio · Tuteur CEP Bénin</h3>
            <div className="text-[11px] text-emerald-200">Assistance pédagogique CM2</div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 text-emerald-200 hover:text-white rounded-lg hover:bg-emerald-700/60"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-br-none shadow-xs'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs whitespace-pre-line'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-slate-500 border border-slate-200 p-3 rounded-xl text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
              <span>Maître Bio consulte les programmes officiels...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Quick Prompts */}
      <div className="p-3 border-t border-slate-100 bg-white">
        <div className="text-[11px] font-semibold text-slate-500 mb-2 flex items-center gap-1">
          <MessageSquare className="w-3 h-3 text-slate-400" />
          <span>Questions fréquentes des élèves :</span>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {SAMPLE_QUESTIONS.slice(0, 3).map((sq, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSend(sq)}
              className="text-[11px] text-slate-700 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 p-1.5 rounded-lg border border-slate-200 whitespace-nowrap shrink-0 transition-colors"
            >
              {sq}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input Bar */}
      <div className="p-3 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Posez votre question sur les leçons..."
            className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isLoading}
            className="p-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
