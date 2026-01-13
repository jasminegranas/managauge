
import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import AnalysisView from './components/AnalysisView';
import { UploadedImage, DeckAnalysisResult, DeckType } from './types';
import { analyzeDeckPhotos } from './geminiService';

const App: React.FC = () => {
  const [deckType, setDeckType] = useState<DeckType | null>(null);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DeckAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (images.length === 0 || !deckType) return;
    
    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const base64Images = images.map(img => img.base64);
      const analysisResult = await analyzeDeckPhotos(base64Images, deckType);
      setResult(analysisResult);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setDeckType(null);
    setImages([]);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 mt-4">
        {!deckType && !result && !isAnalyzing && (
          <div className="flex flex-col items-center justify-center py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-white tracking-tight">Analyze my...</h2>
              <p className="text-slate-400 text-lg">Choose your deck format to begin the power gauge.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
              <button
                onClick={() => setDeckType('Standard')}
                className="group relative bg-slate-900/50 border border-white/10 p-8 rounded-3xl hover:border-amber-500/50 hover:bg-slate-900 transition-all text-left overflow-hidden shadow-2xl"
              >
                <div className="relative z-10 space-y-3">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Standard Deck</h3>
                  <p className="text-slate-400 text-sm">60-card optimized decks. We'll gauge your tier list viability and meta-readiness.</p>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" /></svg>
                </div>
              </button>

              <button
                onClick={() => setDeckType('Commander')}
                className="group relative bg-slate-900/50 border border-white/10 p-8 rounded-3xl hover:border-amber-500/50 hover:bg-slate-900 transition-all text-left overflow-hidden shadow-2xl"
              >
                <div className="relative z-10 space-y-3">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.94 5.5c.944-1.258 2.378-2 3.86-2a.75.75 0 010 1.5c-1.122 0-2.203.555-2.92 1.5a.75.75 0 11-1.19-.915zM10 14.5a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01a.75.75 0 01.75-.75zm3.12-6.5a3.12 3.12 0 11-6.24 0 3.12 3.12 0 016.24 0z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Commander Deck</h3>
                  <p className="text-slate-400 text-sm">100-card Singleton decks. Get a 0-10 power level score, synergy analysis, and cEDH viability.</p>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.94 5.5c.944-1.258 2.378-2 3.86-2a.75.75 0 010 1.5c-1.122 0-2.203.555-2.92 1.5a.75.75 0 11-1.19-.915zM10 14.5a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01a.75.75 0 01.75-.75zm3.12-6.5a3.12 3.12 0 11-6.24 0 3.12 3.12 0 016.24 0z" /></svg>
                </div>
              </button>
            </div>
          </div>
        )}

        {deckType && !result && !isAnalyzing && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-8">
              <button 
                onClick={() => setDeckType(null)}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                Back to Selection
              </button>
              <div className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest">
                {deckType} Analysis
              </div>
            </div>

            <div className="text-center space-y-2 mb-12">
              <h2 className="text-3xl font-bold text-white">Upload {deckType} Cards</h2>
              <p className="text-slate-400">Our expert AI will analyze your {deckType} build from your photos.</p>
            </div>
            
            <ImageUploader 
              images={images} 
              setImages={setImages} 
              isAnalyzing={isAnalyzing} 
            />

            {images.length > 0 && (
              <div className="flex justify-center pt-8">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="px-12 py-4 bg-gradient-to-r from-amber-500 to-amber-700 text-black font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amber-900/20 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm"
                >
                  Analyze {deckType} Power
                </button>
              </div>
            )}
          </div>
        )}

        {isAnalyzing && (
          <div className="flex flex-col items-center justify-center py-20 space-y-8">
            <div className="relative w-32 h-32">
              <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-amber-500 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-4 bg-amber-500/10 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-amber-500 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.94 5.5c.944-1.258 2.378-2 3.86-2a.75.75 0 010 1.5c-1.122 0-2.203.555-2.92 1.5a.75.75 0 11-1.19-.915zM10 14.5a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01a.75.75 0 01.75-.75zm3.12-6.5a3.12 3.12 0 11-6.24 0 3.12 3.12 0 016.24 0z" />
                </svg>
              </div>
            </div>
            <div className="text-center space-y-3">
              <h3 className="text-2xl font-bold text-white">Gauging {deckType} Power...</h3>
              <p className="text-slate-400 max-w-sm animate-pulse">Our expert is identifying your cards and calculating {deckType}-specific synergies.</p>
            </div>
            <div className="w-full max-w-md bg-slate-900 h-1.5 rounded-full overflow-hidden">
               <div className="bg-amber-500 h-full w-1/3 animate-[loading_2s_ease-in-out_infinite]"></div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-900/20 border border-red-500/50 rounded-2xl p-6 text-center space-y-4 max-w-2xl mx-auto my-8">
            <div className="text-red-400 font-bold flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" /></svg>
              Analysis Failed
            </div>
            <p className="text-slate-300 text-sm">{error}</p>
            <button
              onClick={handleReset}
              className="text-white bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors text-sm font-medium"
            >
              Try Again
            </button>
          </div>
        )}

        {result && deckType && (
          <div className="space-y-8">
            <div className="flex justify-between items-center bg-slate-900/40 p-4 rounded-2xl border border-white/5">
               <div className="flex items-center gap-2">
                 <span className="text-slate-400 text-sm">Analysis complete for {images.length} images.</span>
                 <span className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-bold text-slate-500 uppercase">{deckType}</span>
               </div>
               <button 
                onClick={handleReset}
                className="text-amber-500 text-sm font-bold hover:underline"
               >
                 Start New Analysis
               </button>
            </div>
            <AnalysisView result={result} deckType={deckType} />
          </div>
        )}
      </main>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};

export default App;
