import React, { useState } from 'react';
import { UserProfile, UserDataStore } from '../types';
import { storageService } from '../services/storageService';
import {
  Image as ImageIcon,
  Sparkles,
  Download,
  Ratio,
  Maximize2,
  Clock,
  AlertCircle
} from 'lucide-react';

interface IllustrationStudioProps {
  currentUser: UserProfile;
  userData: UserDataStore;
  onUserDataUpdate: (newData: UserDataStore) => void;
}

const ASPECT_RATIOS = [
  { value: '1:1', label: '1:1', desc: 'Carré (Médaille, Avatar, Symbole)' },
  { value: '4:3', label: '4:3', desc: 'Standard Éducatif (Schémas de cours)' },
  { value: '16:9', label: '16:9', desc: 'Panoramique (Fresques, Paysages, Cartes)' },
  { value: '3:2', label: '3:2', desc: 'Photo Documentaire (Monuments)' },
  { value: '3:4', label: '3:4', desc: 'Portrait Vertical (Figures historiques)' },
  { value: '2:3', label: '2:3', desc: 'Affiche Verticale (Posters de révision)' },
  { value: '9:16', label: '9:16', desc: 'Format Mobile Plein Écran' },
  { value: '21:9', label: '21:9', desc: 'Grand Format Cinématique' },
];

const CM2_PRESETS = [
  {
    title: 'Statue équestre de Bio Guéra',
    prompt:
      'Statue équestre héroïque du prince Bio Guéra sur son cheval cabré défendant la liberté dans le Borgou au Bénin, style illustration historique de manuel scolaire, éclairage naturel chaleureux.',
    aspectRatio: '4:3',
  },
  {
    title: 'Schéma du circuit électrique simple',
    prompt:
      'Schéma didactique clair d’un circuit électrique simple avec une pile plate de 4,5V, des fils en cuivre, un interrupteur fermé et une lampe allumée brillante, style manuel de sciences primaire.',
    aspectRatio: '16:9',
  },
  {
    title: 'Graine de haricot en germination',
    prompt:
      'Illustration botanique éducative montrant les étapes de germination d’une graine de haricot : radicule s’enfonçant dans le sol, cotylédons et premières feuilles vertes, fond neutre.',
    aspectRatio: '1:1',
  },
  {
    title: 'Carte du Bénin et ses 12 départements',
    prompt:
      'Carte géographique pédagogique de la République du Bénin montrant les fleuves Ouémé et Mono, la chaîne de l’Atacora et l’Océan Atlantique au Sud, style cartographie claire.',
    aspectRatio: '3:4',
  },
  {
    title: 'Le Roi Béhanzin et ses attributs royaux',
    prompt:
      'Portrait historique majestueux du roi Béhanzin du Danxomè tenant son bâton de commandement (récade), avec le symbole du requin en arrière-plan, couleurs vives et respectueuses.',
    aspectRatio: '3:4',
  },
  {
    title: 'L\'appareil respiratoire humain',
    prompt:
      'Schéma médical simplifié pour écoliers montrant la trachée-artère, les deux poumons et les alvéoles pulmonaires avec circulation d’oxygène, haute lisibilité.',
    aspectRatio: '4:3',
  },
];

export const IllustrationStudio: React.FC<IllustrationStudioProps> = ({
  currentUser,
  userData,
  onUserDataUpdate,
}) => {
  const [prompt, setPrompt] = useState(CM2_PRESETS[0].prompt);
  const [selectedRatio, setSelectedRatio] = useState('4:3');
  const [selectedModel, setSelectedModel] = useState<'gemini-nano-banana-2.1' | 'gemini-3-pro-image'>(
    'gemini-nano-banana-2.1'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [zoomModalImage, setZoomModalImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          aspectRatio: selectedRatio,
          model: selectedModel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la génération.');
      }

      setCurrentImage(data.imageUrl);

      // Save to isolated user store
      storageService.saveGeneratedImage(currentUser.id, {
        url: data.imageUrl,
        prompt: prompt.trim(),
        aspectRatio: selectedRatio,
      });

      const freshUserData = storageService.getUserData(currentUser.id);
      onUserDataUpdate(freshUserData);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(
        err?.message || "Impossible de générer l'illustration. Veuillez réessayer ultérieurement."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyPreset = (preset: (typeof CM2_PRESETS)[0]) => {
    setPrompt(preset.prompt);
    setSelectedRatio(preset.aspectRatio);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-slate-900 rounded-2xl p-6 md:p-8 text-white mb-8 shadow-sm">
        <div className="inline-flex items-center gap-2 text-xs text-emerald-200 mb-2">
          <Ratio className="w-4 h-4 text-amber-300" />
          <span>Atelier Visuel & Pédagogique CM2</span>
          <span aria-hidden="true">·</span>
          <span>Contrôle de ratio d'aspect</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-display font-bold">
          Générateur d'Illustrations & Schémas de Cours
        </h1>
        <p className="text-xs md:text-sm text-emerald-100/90 max-w-2xl mt-2 leading-relaxed">
          Générez des schémas scientifiques (EST) et des représentations historiques ou géographiques (ES) conformes au programme béninois avec un contrôle strict du <strong>format et ratio d'aspect (1:1, 4:3, 16:9, etc.)</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Generator Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Presets for CM2 */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Modèles de schémas CM2 recommandés pour le CEP</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CM2_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className="text-left p-2.5 rounded-lg border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition-colors text-xs"
                >
                  <div className="font-semibold text-slate-800 truncate">{preset.title}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Ratio {preset.aspectRatio}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio Selector - Mandatory Affordance */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Ratio className="w-4 h-4 text-emerald-600" />
                <span>Format du ratio d'aspect (Aspect Ratio)</span>
              </label>
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {selectedRatio}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ASPECT_RATIOS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setSelectedRatio(r.value)}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    selectedRatio === r.value
                      ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/60'
                  }`}
                >
                  <div className="font-mono font-bold text-xs text-slate-900">{r.label}</div>
                  <div className="text-[10px] text-slate-500 truncate mt-0.5">{r.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Description Input */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                Description de l'illustration pédagogique à créer
              </label>
              <textarea
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Décrivez l'élément de cours à illustrer pour votre révision..."
                className="w-full p-3 text-xs md:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white resize-none"
              />
            </div>

            {/* Model Selector */}
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-600 font-medium">Modèle de génération :</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedModel('gemini-nano-banana-2.1')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                    selectedModel === 'gemini-nano-banana-2.1'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  gemini-nano-banana-2.1
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedModel('gemini-3-pro-image')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                    selectedModel === 'gemini-3-pro-image'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  gemini-3-pro-image (Studio)
                </button>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50 text-white font-bold text-xs md:text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Génération de l'illustration en cours...</span>
                </>
              ) : (
                <>
                  <ImageIcon className="w-4 h-4" />
                  <span>Générer l'illustration au ratio {selectedRatio}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Visual Preview & User's Gallery (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Active Generation Preview */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              Aperçu du résultat
            </h3>

            {currentImage ? (
              <div className="space-y-3">
                <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-950 flex items-center justify-center group">
                  <img
                    src={currentImage}
                    alt={prompt}
                    referrerPolicy="no-referrer"
                    className="max-h-[380px] w-auto object-contain mx-auto"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => setZoomModalImage(currentImage)}
                      className="p-2 bg-white/90 rounded-lg text-slate-900 hover:bg-white"
                      title="Agrandir"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    <a
                      href={currentImage}
                      download={`cep_illustration_${Date.now()}.jpg`}
                      className="p-2 bg-white/90 rounded-lg text-slate-900 hover:bg-white"
                      title="Télécharger"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">Ratio : {selectedRatio}</span>
                  <a
                    href={currentImage}
                    download={`cep_illustration_${Date.now()}.jpg`}
                    className="text-emerald-700 font-semibold hover:underline flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Enregistrer l'image</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-10 text-center text-xs text-slate-400 space-y-2">
                <ImageIcon className="w-8 h-8 mx-auto text-slate-300" />
                <p>Aucune illustration générée pour l'instant.</p>
                <p className="text-[11px] text-slate-400">
                  Choisissez un modèle ou écrivez votre consigne pour générer un schéma adapté au CM2.
                </p>
              </div>
            )}
          </div>

          {/* User's Isolated Saved Illustrations Gallery */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Mes schémas enregistrés ({userData.generatedImages.length})</span>
              <Clock className="w-3.5 h-3.5 text-slate-400" />
            </h3>

            {userData.generatedImages.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                Vos schémas et images apparaîtront ici et seront conservés dans votre dossier personnel.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                {userData.generatedImages.map((img) => (
                  <div
                    key={img.id}
                    onClick={() => {
                      setCurrentImage(img.url);
                      setSelectedRatio(img.aspectRatio);
                      setPrompt(img.prompt);
                    }}
                    className="group cursor-pointer rounded-lg border border-slate-200 overflow-hidden relative bg-slate-100"
                  >
                    <img
                      src={img.url}
                      alt={img.prompt}
                      referrerPolicy="no-referrer"
                      className="w-full h-24 object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="p-1.5 bg-white text-[10px] text-slate-700 truncate font-medium">
                      {img.prompt}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Zoom Viewer */}
      {zoomModalImage && (
        <div
          onClick={() => setZoomModalImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-4xl max-h-[90vh] relative">
            <img
              src={zoomModalImage}
              alt="Zoom illustration"
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
            />
            <p className="text-center text-xs text-slate-300 mt-2">
              Cliquez n'importe où pour fermer
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
