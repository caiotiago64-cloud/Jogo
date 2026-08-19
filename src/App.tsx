/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Board } from './components/Board';
import { ScoreBoard } from './components/ScoreBoard';
import { GameControls } from './components/GameControls';
import { GameStatus } from './components/GameStatus';
import { Header } from './components/Header';
import { BoardState, Difficulty, GameMode, Player, ScoreState, WinResult } from './types';
import { checkWinner } from './utils/gameLogic';
import { getAIMove } from './utils/ai';
import { sounds } from './utils/audio';

const INITIAL_BOARD: BoardState = Array(9).fill(null);

export default function App() {
  // Game states
  const [board, setBoard] = useState<BoardState>(INITIAL_BOARD);
  const [currentTurn, setCurrentTurn] = useState<Player>('X');
  const [startingPlayer, setStartingPlayer] = useState<Player>('X');
  const [winResult, setWinResult] = useState<WinResult | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>('pvp');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Player custom names
  const [playerXName, setPlayerXName] = useState<string>('Jogador 1');
  const [playerOName, setPlayerOName] = useState<string>('Jogador 2');

  // Scores (with local storage caching)
  const [scores, setScores] = useState<Record<GameMode, ScoreState>>(() => {
    try {
      const saved = localStorage.getItem('tictactoe_scores');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore fallback
    }
    return {
      pvp: { x: 0, o: 0, draws: 0 },
      pve: { x: 0, o: 0, draws: 0 },
    };
  });

  // Dark mode class sync
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Persist scores
  useEffect(() => {
    try {
      localStorage.setItem('tictactoe_scores', JSON.stringify(scores));
    } catch {
      // Ignore
    }
  }, [scores]);

  // Sync sound settings
  useEffect(() => {
    sounds.setSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  // Reset current round
  const handleResetRound = useCallback(() => {
    setBoard(INITIAL_BOARD);
    setWinResult(null);
    setIsAiThinking(false);
    // Alternate starting player for fair rounds
    const nextStart = startingPlayer === 'X' ? 'O' : 'X';
    setStartingPlayer(nextStart);
    setCurrentTurn(nextStart);
    sounds.playReset();
  }, [startingPlayer]);

  // Reset entire score
  const handleResetScore = () => {
    setScores((prev) => ({
      ...prev,
      [gameMode]: { x: 0, o: 0, draws: 0 },
    }));
    sounds.playReset();
  };

  // Change game mode
  const handleSelectGameMode = (mode: GameMode) => {
    if (mode !== gameMode) {
      setGameMode(mode);
      setBoard(INITIAL_BOARD);
      setWinResult(null);
      setCurrentTurn('X');
      setStartingPlayer('X');
      setIsAiThinking(false);
      sounds.playReset();
    }
  };

  // Handle cell selection
  const makeMove = useCallback(
    (index: number, player: Player) => {
      if (board[index] !== null || winResult !== null) return false;

      const newBoard = [...board];
      newBoard[index] = player;
      setBoard(newBoard);
      sounds.playMove(player);

      const result = checkWinner(newBoard);

      if (result) {
        setWinResult(result);
        if (result.winner === 'draw') {
          sounds.playDraw();
          setScores((prev) => ({
            ...prev,
            [gameMode]: {
              ...prev[gameMode],
              draws: prev[gameMode].draws + 1,
            },
          }));
        } else {
          sounds.playWin();
          confetti({
            particleCount: 55,
            spread: 60,
            origin: { y: 0.65 },
            colors: ['#6366f1', '#f43f5e', '#eab308'],
          });
          setScores((prev) => ({
            ...prev,
            [gameMode]: {
              ...prev[gameMode],
              [result.winner === 'X' ? 'x' : 'o']: prev[gameMode][result.winner === 'X' ? 'x' : 'o'] + 1,
            },
          }));
        }
      } else {
        setCurrentTurn(player === 'X' ? 'O' : 'X');
      }

      return true;
    },
    [board, gameMode, winResult]
  );

  const handleCellClick = (index: number) => {
    if (isAiThinking || winResult !== null || board[index] !== null) return;

    // In PvE mode, human is always X
    if (gameMode === 'pve' && currentTurn !== 'X') return;

    makeMove(index, currentTurn);
  };

  // AI Turn effect
  const isMounted = useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (gameMode === 'pve' && currentTurn === 'O' && winResult === null) {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
        if (!isMounted.current) return;
        const aiIndex = getAIMove(board, difficulty, 'O', 'X');
        if (aiIndex !== -1) {
          makeMove(aiIndex, 'O');
        }
        setIsAiThinking(false);
      }, 420); // Natural thinking pause

      return () => clearTimeout(timer);
    }
  }, [board, currentTurn, difficulty, gameMode, makeMove, winResult]);

  // Keyboard navigation support (numbers 1-9 or Numpad)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      // Key 1-9 standard row
      if (e.key >= '1' && e.key <= '9') {
        const keyMap: Record<string, number> = {
          '1': 0, '2': 1, '3': 2,
          '4': 3, '5': 4, '6': 5,
          '7': 6, '8': 7, '9': 8,
        };
        const idx = keyMap[e.key];
        if (idx !== undefined) {
          handleCellClick(idx);
        }
      }

      // Reset shortcut 'r' or 'R'
      if (e.key === 'r' || e.key === 'R') {
        handleResetRound();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleCellClick, handleResetRound]);

  return (
    <div
      id="app-root"
      className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between py-6 sm:py-8 px-4 font-sans transition-colors duration-200"
    >
      <div className="w-full max-w-[420px] mx-auto flex flex-col items-center gap-3.5">
        {/* Header */}
        <Header />

        {/* Score Board */}
        <ScoreBoard
          score={scores[gameMode]}
          currentTurn={currentTurn}
          isGameOver={winResult !== null}
          gameMode={gameMode}
          playerXName={playerXName}
          playerOName={playerOName}
        />

        {/* Status Indicator Pill */}
        <GameStatus
          winResult={winResult}
          currentTurn={currentTurn}
          isAiThinking={isAiThinking}
          gameMode={gameMode}
          playerXName={playerXName}
          playerOName={playerOName}
          onRematch={handleResetRound}
        />

        {/* 3x3 Board */}
        <Board
          board={board}
          onCellClick={handleCellClick}
          winningLine={winResult?.line}
          isGameOver={winResult !== null}
          isAiThinking={isAiThinking}
          currentTurn={currentTurn}
        />

        {/* Game Controls & Mode Selection */}
        <GameControls
          gameMode={gameMode}
          onSelectGameMode={handleSelectGameMode}
          difficulty={difficulty}
          onSelectDifficulty={setDifficulty}
          onResetRound={handleResetRound}
          onResetScore={handleResetScore}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        />
      </div>

      {/* Footer info */}
      <footer className="mt-6 text-center text-[11px] text-slate-400 dark:text-slate-500 font-medium">
        <p>Use o teclado (números 1 a 9) para jogar. Pressione <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded font-mono text-[10px] text-slate-700 dark:text-slate-300">R</kbd> para um Novo Jogo.</p>
      </footer>
    </div>
  );
}
