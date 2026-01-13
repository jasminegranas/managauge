
import React from 'react';
import { DeckAnalysisResult, DeckType } from '../types';
import DeckChat from './DeckChat';

interface AnalysisViewProps {
  result: DeckAnalysisResult;
  deckType: DeckType;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, deckType }) => {
  const getScoreColor = (score: number) => {
    if (score >= 9) return 'text-purple-400';
    if (score >= 7) return 'text-amber-400';
    if (score >= 5) return 'text-green-400';
    return 'text-slate-400';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Top Hero Section: Score, Strengths, Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-slate-900/50 rounded-3xl p-8 border border-white/10 flex flex-col items-center justify-center text-center space-y-4">
          <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-widest">Overall Power Level</h3>
          <div className="relative">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="transparent"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="12"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="12"
                strokeDasharray={552}
                strokeDashoffset={552 - (552 * result.overallScore) / 10}
                className={`${getScoreColor(result.overallScore)} transition-all duration-1000 ease-out`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-6xl font-bold mtg-font ${getScoreColor(result.overallScore)}`}>
                {result.overallScore.toFixed(1)}
              </span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-white">{result.powerCategory}</p>
            <p className="text-slate-400 text-sm italic">"{result.competitiveEdge}"</p>
          </div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/50 rounded-3xl p-6 border border-white/10 space-y-4">
            <h4 className="text-amber-400 text-sm font-bold uppercase flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a.75.75 0 00-1.06-1.06L9 11.336 7.353 9.69a.75.75 0 00-1.06 1.06l2.183 2.183a.75.75 0 001.06 0l4.17-4.17z" clipRule="evenodd" /></svg>
              Strengths
            </h4>
            <ul className="space-y-3">
              {result.strengths.map((s, i) => (
                <li key={i} className="text-slate-200 text-sm flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/50 rounded-3xl p-6 border border-white/10 space-y-4">
            <h4 className="text-red-400 text-sm font-bold uppercase flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>
              Weaknesses
            </h4>
            <ul className="space-y-3">
              {result.weaknesses.map((w, i) => (
                <li key={i} className="text-slate-200 text-sm flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <DeckChat identifiedCards={result.identifiedCards} deckType={deckType} />

      {/* Analysis Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 rounded-3xl p-6 border border-white/10 space-y-4">
          <h4 className="text-blue-400 text-sm font-bold uppercase tracking-wider">Strategy Breakdown</h4>
          <p className="text-slate-300 text-sm leading-relaxed">{result.strategyBreakdown}</p>
        </div>
        <div className="bg-slate-900/50 rounded-3xl p-6 border border-white/10 space-y-4">
          <h4 className="text-purple-400 text-sm font-bold uppercase tracking-wider">Mana Curve Insight</h4>
          <p className="text-slate-300 text-sm leading-relaxed">{result.manaCurveInsight}</p>
        </div>
      </div>

      {/* Key Cards Identified */}
      <div className="bg-slate-900/50 rounded-3xl p-6 border border-white/10">
        <h4 className="text-emerald-400 text-sm font-bold uppercase mb-6 tracking-wider">MVP Cards Identified</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {result.keyCards.map((card, i) => (
            <div key={i} className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center mb-2">
                <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM6.464 14.95a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414-1.414l-.707-.707z" /></svg>
              </div>
              <p className="text-white text-xs font-bold truncate w-full">{card}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Full Card List Table */}
      <div className="bg-slate-900/50 rounded-3xl p-6 border border-white/10 overflow-hidden">
        <h4 className="text-slate-400 text-sm font-bold uppercase mb-4 tracking-wider">Identified Inventory</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 text-slate-500">
                <th className="py-3 px-4 font-medium uppercase tracking-tighter">Card Name</th>
                <th className="py-3 px-4 font-medium uppercase tracking-tighter">Type</th>
                <th className="py-3 px-4 font-medium uppercase tracking-tighter">Rarity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {result.identifiedCards.map((card, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 text-slate-200 font-medium">{card.name}</td>
                  <td className="py-3 px-4 text-slate-400">{card.type}</td>
                  <td className="py-3 px-4">
                    {card.rarity ? (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold border ${
                        card.rarity.toLowerCase().includes('mythic') ? 'border-orange-500/50 text-orange-400 bg-orange-500/10' :
                        card.rarity.toLowerCase().includes('rare') ? 'border-amber-500/50 text-amber-400 bg-amber-500/10' :
                        'border-slate-500/50 text-slate-400 bg-slate-500/10'
                      }`}>
                        {card.rarity}
                      </span>
                    ) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
