import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameMode, Player, WinResult } from '../types';
import { Trophy, RefreshCw } from 'lucide-react';

interface GameStatusProps {
  winResult: WinResult | null;
  currentTurn: Player;
  isAiThinking: boolean;
  gameMode: GameMode;
  playerXName: string;
  playerOName: string;
  onRematch: () => void;
}

export const GameStatus: React.FC<GameStatusProps> = ({
  winResult,
  currentTurn,
  isAiThinking,
  gameMode,
  playerXName,
  playerOName,
  onRematch,
}) => {
  return (
    <div id="game-status-wrapper" className="min-h-[48px] flex items-center justify-center my-1">
      <AnimatePresence mode="wait">
        {winResult ? (
          <motion.div
            key="game-over-banner"
            id="status-indicator"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`flex items-center gap-3 px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm transition-all ${
              winResult.winner === 'draw'
                ? 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                : 'bg-emerald-500 text-white'
            }`}
          >
            {winResult.winner === 'draw' ? (
              <span>Empate!</span>
            ) : (
              <div className="flex items-center gap-1.5">
                <Trophy className="w-4 h-4" />
                <span>
                  {winResult.winner === 'X'
                    ? `Vencedor: ${playerXName || 'Jogador 1'}!`
                    : gameMode === 'pve'
                    ? 'Vencedor: Computador!'
                    : `Vencedor: ${playerOName || 'Jogador 2'}!`}
                </span>
              </div>
            )}

            <button
              id="btn-quick-rematch"
              type="button"
              onClick={onRematch}
              className="ml-2 inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 hover:bg-white/30 text-white text-[11px] font-bold rounded-full transition-transform active:scale-95 cursor-pointer uppercase tracking-wider"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Novo Jogo</span>
            </button>
          </motion.div>
        ) : isAiThinking ? (
          <motion.div
            key="ai-thinking"
            id="status-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center px-8 py-2.5 bg-slate-200 dark:bg-slate-800 rounded-full text-rose-500 dark:text-rose-400 font-medium uppercase tracking-wider text-xs sm:text-sm flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span>Computador pensando...</span>
          </motion.div>
        ) : (
          <motion.div
            key="active-turn"
            id="status-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center px-8 py-2.5 bg-slate-200 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 font-medium uppercase tracking-wider text-xs sm:text-sm shadow-xs"
          >
            <span>
              Vez de:{' '}
              <strong className={currentTurn === 'X' ? 'text-blue-500' : 'text-rose-500'}>
                {currentTurn === 'X'
                  ? playerXName || 'Jogador 1'
                  : gameMode === 'pve'
                  ? 'Computador'
                  : playerOName || 'Jogador 2'}
              </strong>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

