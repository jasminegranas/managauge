
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 text-center border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50">
      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-700 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-900/20 mb-2">
          <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.94 5.5c.944-1.258 2.378-2 3.86-2a.75.75 0 010 1.5c-1.122 0-2.203.555-2.92 1.5a.75.75 0 11-1.19-.915zM10 14.5a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01a.75.75 0 01.75-.75zm3.12-6.5a3.12 3.12 0 11-6.24 0 3.12 3.12 0 016.24 0z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold mtg-font tracking-wider gradient-text uppercase">ManaGauge</h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          Professional Magic: The Gathering analyzer for Commander and Standard decks. Identify cards, assess synergies, and gauge your competitive edge across formats.
        </p>
      </div>
    </header>
  );
};

export default Header;
