import React from 'react';
import { GameMode, Player, ScoreState } from '../types';
import { Bot, User } from 'lucide-react';

interface ScoreBoardProps {
  score: ScoreState;
  currentTurn: Player;
  isGameOver: boolean;
  gameMode: GameMode;
  playerXName: string;
  playerOName: string;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  score,
  currentTurn,
  isGameOver,
  gameMode,
  playerXName,
  playerOName,
}) => {
  const isXActive = !isGameOver && currentTurn === 'X';
  const isOActive = !isGameOver && currentTurn === 'O';

  return (
    <div id="scoreboard" className="flex w-full max-w-[420px] justify-between items-center gap-3 sm:gap-4 mx-auto mb-2">
      {/* Player 1 (X) Card */}
      <div
        id="p1-card"
        className={`flex-1 flex flex-col items-center p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border-2 transition-all duration-300 ${
          isXActive
            ? 'border-blue-500 shadow-md ring-4 ring-blue-500/10'
            : 'border-slate-200/80 dark:border-slate-800/80 opacity-90'
        }`}
      >
        <span className="text-blue-500 text-3xl sm:text-4xl font-black mb-1 leading-none select-none">
          X
        </span>
        <div className="flex items-center gap-1 text-slate-700 dark:text-slate-200 font-bold uppercase text-[11px] sm:text-xs tracking-wider">
          <User className="w-3 h-3 text-blue-500" />
          <span className="truncate max-w-[80px]">{playerXName || 'JOGADOR 1'}</span>
        </div>
        <span id="score1" className="text-xl sm:text-2xl font-mono font-bold mt-1 text-slate-400 dark:text-slate-500">
          {score.x}
        </span>
      </div>

      {/* Draws / Ties Center Badge */}
      <div
        id="draws-badge"
        className="flex flex-col items-center justify-center px-2 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-slate-700/60"
      >
        <span className="text-[10px] uppercase font-bold tracking-wider">Empates</span>
        <span className="text-sm sm:text-base font-mono font-semibold text-slate-600 dark:text-slate-300">
          {score.draws}
        </span>
      </div>

      {/* Player 2 (O) Card */}
      <div
        id="p2-card"
        className={`flex-1 flex flex-col items-center p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border-2 transition-all duration-300 ${
          isOActive
            ? 'border-rose-500 shadow-md ring-4 ring-rose-500/10'
            : 'border-slate-200/80 dark:border-slate-800/80 opacity-90'
        }`}
      >
        <span className="text-rose-500 text-3xl sm:text-4xl font-black mb-1 leading-none select-none">
          O
        </span>
        <div className="flex items-center gap-1 text-slate-700 dark:text-slate-200 font-bold uppercase text-[11px] sm:text-xs tracking-wider">
          {gameMode === 'pve' ? <Bot className="w-3 h-3 text-rose-500" /> : <User className="w-3 h-3 text-rose-500" />}
          <span className="truncate max-w-[80px]">
            {gameMode === 'pve' ? 'COMPUTADOR' : playerOName || 'JOGADOR 2'}
          </span>
        </div>
        <span id="score2" className="text-xl sm:text-2xl font-mono font-bold mt-1 text-slate-400 dark:text-slate-500">
          {score.o}
        </span>
      </div>
    </div>
  );
};

