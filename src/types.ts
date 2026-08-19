export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type BoardState = CellValue[];

export type GameMode = 'pvp' | 'pve'; // pvp: 2 jogadores | pve: contra computador
export type Difficulty = 'easy' | 'medium' | 'impossible';

export interface WinResult {
  winner: Player | 'draw';
  line?: [number, number, number];
}

export interface ScoreState {
  x: number;
  o: number;
  draws: number;
}

export interface GameHistoryItem {
  id: string;
  date: string;
  winner: Player | 'draw';
  mode: GameMode;
  difficulty?: Difficulty;
  totalMoves: number;
}
