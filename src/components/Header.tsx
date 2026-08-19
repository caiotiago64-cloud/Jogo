import React from 'react';

export const Header: React.FC = () => {
  return (
    <header id="app-header" className="text-center pt-2 pb-2">
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 mb-1.5 uppercase">
        Jogo da Velha
      </h1>
      <p className="text-slate-500 dark:text-slate-400 uppercase tracking-widest text-xs font-semibold">
        Interface Minimalista
      </p>
    </header>
  );
};

