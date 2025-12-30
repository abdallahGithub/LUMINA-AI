
import React, { useState } from 'react';
import { AppStatus, ProcessedImage } from './types';
import { analyzeImageWithGemini } from './services/geminiService';
import { processImageInCanvas } from './services/imageProcessor';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import AnalysisView from './components/AnalysisView';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [processedData, setProcessedData] = useState<ProcessedImage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setStatus(AppStatus.ANALYZING);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64 = reader.result as string;
        
        const analysis = await analyzeImageWithGemini(base64);
        setStatus(AppStatus.PROCESSING);

        const enhancedUrl = await processImageInCanvas(base64, analysis);

        setProcessedData({
          originalUrl: base64,
          enhancedUrl,
          analysis
        });
        setStatus(AppStatus.COMPLETED);
      };
    } catch (err: any) {
      console.error(err);
      setError("L'analyse a échoué. Veuillez essayer une autre image.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleDownload = () => {
    if (!processedData) return;
    const link = document.createElement('a');
    link.download = 'lumina_abglobal_ia.jpg';
    link.href = processedData.enhancedUrl;
    link.click();
  };

  const reset = () => {
    setProcessedData(null);
    setStatus(AppStatus.IDLE);
    setError(null);
    setShowAbout(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-12 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center max-w-7xl">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={reset}>
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-400 rounded-lg shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform" />
          <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
            LUMINA <span className="text-blue-500">AI</span>
          </h1>
        </div>
        <div className="flex gap-6 text-sm font-medium text-zinc-500">
          <button onClick={() => setShowAbout(!showAbout)} className="hover:text-white transition-colors">
            À propos
          </button>
        </div>
      </header>

      <main className="w-full max-w-5xl mt-12">
        {showAbout ? (
          <div className="max-w-2xl mx-auto py-20 text-center space-y-6 animate-in fade-in slide-in-from-top-4">
             <h2 className="text-4xl font-bold">À propos de Lumina AI</h2>
             <p className="text-zinc-400 leading-relaxed text-lg">
               Lumina AI est une solution de retouche photo intelligente conçue pour simplifier le flux de travail des créateurs. 
               Notre mission est de rendre la qualité professionnelle accessible en un seul clic.
             </p>
             <div className="p-8 glass rounded-3xl border border-blue-500/20">
               <p className="text-white font-medium">
                 Cette application est développée par <span className="text-blue-400 font-bold">Abglobal</span>, 
                 une entreprise spécialisée dans le développement de solutions d'intelligence artificielle sur mesure.
               </p>
             </div>
             <button onClick={() => setShowAbout(false)} className="text-blue-400 hover:underline">Retour à l'accueil</button>
          </div>
        ) : (
          <>
            {status === AppStatus.IDLE && (
              <div className="flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="space-y-4 max-w-2xl">
                  <span className="inline-block px-4 py-1.5 rounded-full glass text-blue-400 text-[10px] font-bold tracking-widest uppercase">
                    Intelligence Photo de Nouvelle Génération
                  </span>
                  <h2 className="text-5xl sm:text-7xl font-bold leading-tight">
                    La perfection <br/><span className="text-blue-500">en un clic.</span>
                  </h2>
                  <p className="text-zinc-400 text-lg">
                    Amélioration d'image de qualité professionnelle propulsée par l'IA visuelle de Google. 
                    Téléchargez, analysez et sublimez vos photos instantanément.
                  </p>
                </div>

                <label className="group relative cursor-pointer w-full max-w-xl">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFileUpload}
                  />
                  <div className="glass border-2 border-dashed border-white/10 group-hover:border-blue-500/50 p-12 rounded-3xl transition-all duration-300 flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-8 h-8 text-zinc-500 group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-medium">Cliquez pour télécharger ou glissez-déposer</p>
                      <p className="text-sm text-zinc-500 mt-1">RAW, JPG, PNG jusqu'à 20 Mo</p>
                    </div>
                  </div>
                </label>
                <p className="text-zinc-600 text-[10px] uppercase tracking-widest font-bold">Gratuit et Illimité</p>
              </div>
            )}

            {(status === AppStatus.ANALYZING || status === AppStatus.PROCESSING) && (
              <div className="flex flex-col items-center justify-center py-24 space-y-6">
                <div className="relative">
                   <div className="w-24 h-24 rounded-full border-t-2 border-blue-500 animate-spin" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-16 h-16 rounded-full glass" />
                   </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-medium">
                    {status === AppStatus.ANALYZING ? "Gemini analyse les pixels..." : "Application des retouches..."}
                  </h3>
                  <p className="text-zinc-500 text-sm animate-pulse italic">
                    {status === AppStatus.ANALYZING 
                      ? "Détection du sujet et du profil colorimétrique..." 
                      : "Calibration de la plage dynamique et saturation..."}
                  </p>
                </div>
              </div>
            )}

            {status === AppStatus.COMPLETED && processedData && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-in fade-in zoom-in-95 duration-700">
                <div className="lg:col-span-7 space-y-6">
                  <BeforeAfterSlider 
                    beforeUrl={processedData.originalUrl}
                    afterUrl={processedData.enhancedUrl}
                  />
                  <div className="flex gap-4">
                    <button 
                      onClick={handleDownload}
                      className="flex-1 py-4 px-6 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20 active:scale-95"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Exporter en Haute Qualité
                    </button>
                    <button 
                      onClick={reset}
                      className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                      title="Recommencer"
                    >
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <AnalysisView analysis={processedData.analysis} />
                </div>
              </div>
            )}

            {status === AppStatus.ERROR && (
              <div className="flex flex-col items-center py-20 text-center">
                 <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                 </div>
                 <h3 className="text-2xl font-bold mb-2">Une erreur est survenue</h3>
                 <p className="text-zinc-500 mb-8">{error}</p>
                 <button 
                    onClick={reset}
                    className="px-8 py-3 glass rounded-xl text-white font-medium hover:bg-white/10 transition-colors"
                 >
                    Réessayer
                 </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="mt-24 pb-12 flex flex-col items-center gap-2">
        <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">
          Développé par <span className="text-blue-500">Abglobal</span>
        </p>
        <p className="text-zinc-700 text-[9px] uppercase tracking-widest">
          Propulsé par Google Gemini &bull; Solution IA de Pointe
        </p>
      </footer>
    </div>
  );
};

export default App;
