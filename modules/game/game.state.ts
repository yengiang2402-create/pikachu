import { Board } from "../board/board.model";
import { Position } from "@/types/Position";

export type GameStatus =
  | "START"
  | "PLAYING"
  | "PAUSED"
  | "GAME_OVER"
  | "VICTORY"
  | "LEVEL_COMPLETED";

export interface GameState {
  board: Board;
  level: number;
  score: number;
  highScore: number;
  timeLeft: number;
  hintsLeft: number;
  shufflesLeft: number;
  status: GameStatus;
  selectedTile: Position | null; // Coordinates of the first selected tile
  connectingPath: Position[] | null; // Connection path currently active for matched animation
}
