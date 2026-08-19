import { BoardState, Difficulty, Player } from '../types';
import { WINNING_LINES, checkWinner } from './gameLogic';

export function getAvailableMoves(board: BoardState): number[] {
  return board
    .map((val, idx) => (val === null ? idx : null))
    .filter((val): val is number => val !== null);
}

// Minimax algorithm for impossible difficulty
function minimax(
  board: BoardState,
  depth: number,
  isMaximizing: boolean,
  aiPlayer: Player,
  humanPlayer: Player
): { score: number; bestMove?: number } {
  const result = checkWinner(board);

  if (result) {
    if (result.winner === aiPlayer) {
      return { score: 10 - depth };
    } else if (result.winner === humanPlayer) {
      return { score: depth - 10 };
    } else if (result.winner === 'draw') {
      return { score: 0 };
    }
  }

  const availableMoves = getAvailableMoves(board);
  if (availableMoves.length === 0) {
    return { score: 0 };
  }

  if (isMaximizing) {
    let maxScore = -Infinity;
    let bestMove = availableMoves[0];

    for (const move of availableMoves) {
      const nextBoard = [...board];
      nextBoard[move] = aiPlayer;
      const evaluation = minimax(nextBoard, depth + 1, false, aiPlayer, humanPlayer);
      if (evaluation.score > maxScore) {
        maxScore = evaluation.score;
        bestMove = move;
      }
    }
    return { score: maxScore, bestMove };
  } else {
    let minScore = Infinity;
    let bestMove = availableMoves[0];

    for (const move of availableMoves) {
      const nextBoard = [...board];
      nextBoard[move] = humanPlayer;
      const evaluation = minimax(nextBoard, depth + 1, true, aiPlayer, humanPlayer);
      if (evaluation.score < minScore) {
        minScore = evaluation.score;
        bestMove = move;
      }
    }
    return { score: minScore, bestMove };
  }
}

// Find a move that wins immediately or blocks an immediate win
function findWinningOrBlockingMove(board: BoardState, player: Player): number | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    const cells = [board[a], board[b], board[c]];
    const countPlayer = cells.filter((c) => c === player).length;
    const countEmpty = cells.filter((c) => c === null).length;

    if (countPlayer === 2 && countEmpty === 1) {
      if (board[a] === null) return a;
      if (board[b] === null) return b;
      if (board[c] === null) return c;
    }
  }
  return null;
}

export function getAIMove(
  board: BoardState,
  difficulty: Difficulty,
  aiPlayer: Player = 'O',
  humanPlayer: Player = 'X'
): number {
  const availableMoves = getAvailableMoves(board);
  if (availableMoves.length === 0) return -1;

  if (difficulty === 'easy') {
    // Completely random move
    const randomIndex = Math.floor(Math.random() * availableMoves.length);
    return availableMoves[randomIndex];
  }

  if (difficulty === 'medium') {
    // 70% chance to play strategically, 30% chance to play random
    const isStrategic = Math.random() < 0.7;

    if (isStrategic) {
      // 1. Win if possible
      const winMove = findWinningOrBlockingMove(board, aiPlayer);
      if (winMove !== null) return winMove;

      // 2. Block human win
      const blockMove = findWinningOrBlockingMove(board, humanPlayer);
      if (blockMove !== null) return blockMove;

      // 3. Take center if available
      if (board[4] === null && Math.random() < 0.6) {
        return 4;
      }
    }

    // Otherwise random
    const randomIndex = Math.floor(Math.random() * availableMoves.length);
    return availableMoves[randomIndex];
  }

  // Impossible difficulty (Minimax)
  const result = minimax(board, 0, true, aiPlayer, humanPlayer);
  return result.bestMove ?? availableMoves[0];
}
