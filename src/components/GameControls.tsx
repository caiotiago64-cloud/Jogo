import React from 'react';
import { Difficulty, GameMode } from '../types';
import { Bot, RotateCcw, Trash2, Users, Volume2, VolumeX, Moon, Sun } from 'lucide-react';

interface GameControlsProps {
  gameMode: GameMode;
  onSelectGameMode: (mode: GameMode) => void;
  difficulty: Difficulty;
  onSelectDifficulty: (difficulty: Difficulty) => void;
  onResetRound: () => void;
  onResetScore: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  gameMode,
  onSelectGameMode,
  difficulty,
  onSelectDifficulty,
  onResetRound,
  onResetScore,
  soundEnabled,
  onToggleSound,
  isDarkMode,
  onToggleDarkMode,
}) => {
  return (
    <div id="game-controls-container" className="w-full max-w-[420px] mx-auto flex flex-col gap-3">
      {/* Primary Novo Jogo Button */}
      <button
        id="btn-new-game"
        type="button"
        onClick={onResetRound}
        className="w-full py-3.5 sm:py-4 bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-lg shadow-slate-200 dark:shadow-none hover:bg-slate-900 dark:hover:bg-white active:scale-95 transition-all uppercase tracking-widest text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2 select-none"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Novo Jogo</span>
      </button>

      {/* Mode Selector Tabs */}
      <div className="flex p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl border border-slate-300/40 dark:border-slate-700/40">
        <button
          id="btn-mode-pvp"
          type="button"
          onClick={() => onSelectGameMode('pvp')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer ${
            gameMode === 'pvp'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4 text-blue-500" />
          <span>2 Jogadores</span>
        </button>

        <button
          id="btn-mode-pve"
          type="button"
          onClick={() => onSelectGameMode('pve')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer ${
            gameMode === 'pve'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Bot className="w-4 h-4 text-rose-500" />
          <span>Robô (IA)</span>
        </button>
      </div>

      {/* Difficulty Selector (Visible only in PvE mode) */}
      {gameMode === 'pve' && (
        <div id="difficulty-selector" className="flex items-center justify-between gap-1.5 p-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-lg border border-slate-300/30 dark:border-slate-700/30">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2">Nível:</span>
          <div className="flex gap-1 flex-1">
            {(
              [
                { id: 'easy', label: 'Fácil' },
                { id: 'medium', label: 'Médio' },
                { id: 'impossible', label: 'Imbatível' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                id={`btn-difficulty-${item.id}`}
                type="button"
                onClick={() => onSelectDifficulty(item.id)}
                className={`flex-1 py-1 px-1.5 text-[11px] font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer ${
                  difficulty === item.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Auxiliary settings */}
      <div className="flex items-center justify-center gap-2 pt-0.5">
        <button
          id="btn-reset-score"
          type="button"
          onClick={onResetScore}
          title="Zerar Placar"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-xl border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer shadow-xs"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Zerar Placar</span>
        </button>

        <button
          id="btn-toggle-sound"
          type="button"
          onClick={onToggleSound}
          title={soundEnabled ? 'Silenciar som' : 'Ativar som'}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-xl border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer shadow-xs"
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-blue-500" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
          <span>{soundEnabled ? 'Som Ativo' : 'Mudo'}</span>
        </button>

        <button
          id="btn-toggle-theme"
          type="button"
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Tema Claro' : 'Tema Escuro'}
          className="p-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer shadow-xs"
          aria-label="Alternar tema"
        >
          {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
        </button>
      </div>
    </div>
  );
};

