import { BoardState, WinResult } from '../types';

export const WINNING_LINES: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(board: BoardState): WinResult | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a]!,
        line,
      };
    }
  }

  // Check for draw
  if (board.every((cell) => cell !== null)) {
    return {
      winner: 'draw',
    };
  }

  return null;
}
