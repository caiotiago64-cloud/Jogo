import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BoardState, CellValue, Player } from '../types';

interface BoardProps {
  board: BoardState;
  onCellClick: (index: number) => void;
  winningLine?: [number, number, number];
  isGameOver: boolean;
  isAiThinking: boolean;
  currentTurn: Player;
}

export const Board: React.FC<BoardProps> = ({
  board,
  onCellClick,
  winningLine,
  isGameOver,
  isAiThinking,
  currentTurn,
}) => {
  const [hoveredCell, setHoveredCell] = React.useState<number | null>(null);

  const isWinningCell = (index: number) => {
    return winningLine ? winningLine.includes(index) : false;
  };

  return (
    <div id="game-board-container" className="relative w-full max-w-[340px] sm:max-w-[390px] aspect-square mx-auto my-2">
      {/* Board 3x3 Grid from Sleek Interface Theme */}
      <div
        id="grid"
        className="grid grid-cols-3 grid-rows-3 gap-3 w-full h-full bg-slate-200 dark:bg-slate-800 p-3 rounded-2xl shadow-inner"
      >
        {board.map((cell, index) => {
          const isWin = isWinningCell(index);
          const isEmpty = cell === null;
          const isInteractive = isEmpty && !isGameOver && !isAiThinking;

          return (
            <button
              id={`board-cell-${index}`}
              data-index={index}
              key={index}
              type="button"
              disabled={!isInteractive}
              onClick={() => onCellClick(index)}
              onMouseEnter={() => isInteractive && setHoveredCell(index)}
              onMouseLeave={() => setHoveredCell(null)}
              aria-label={`Posição ${index + 1}${cell ? `, ocupada por ${cell}` : ', vazia'}`}
              className={`cell relative w-full h-full rounded-xl flex items-center justify-center text-5xl sm:text-6xl font-black transition-all duration-150 select-none outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 shadow-xs ${
                isWin
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-500 shadow-md scale-[1.02]'
                  : 'bg-white dark:bg-slate-900 border border-transparent'
              } ${
                isInteractive
                  ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/80 active:scale-[0.97]'
                  : 'cursor-default'
              }`}
            >
              {/* Active Marker */}
              <AnimatePresence mode="wait">
                {cell && (
                  <CellMarker
                    value={cell}
                    isWin={isWin}
                  />
                )}
              </AnimatePresence>

              {/* Ghost Marker on Hover */}
              {isInteractive && hoveredCell === index && (
                <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                  <span className={`text-4xl sm:text-5xl font-black ${currentTurn === 'X' ? 'text-blue-500' : 'text-rose-500'}`}>
                    {currentTurn}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface CellMarkerProps {
  value: CellValue;
  isWin?: boolean;
}

const CellMarker: React.FC<CellMarkerProps> = ({ value, isWin }) => {
  if (value === 'X') {
    return (
      <motion.span
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.3, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 26 }}
        className={`leading-none select-none font-black ${
          isWin ? 'text-emerald-600 dark:text-emerald-400' : 'text-blue-500'
        }`}
      >
        X
      </motion.span>
    );
  }

  if (value === 'O') {
    return (
      <motion.span
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.3, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 26 }}
        className={`leading-none select-none font-black ${
          isWin ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
        }`}
      >
        O
      </motion.span>
    );
  }

  return null;
};

