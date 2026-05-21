import { Board } from "../board/board.model";
import { Position } from "@/types/Position";

/**
 * Checks if a cell is empty (walkable).
 * A cell is considered empty if:
 * 1. It is either the start (p1) or end (p2) point of our search path.
 * 2. It is on the virtual border (row = -1, row = rows, col = -1, col = cols).
 * 3. It is inside the board boundaries and the tile has been removed (isRemoved === true).
 */
export function isCellEmpty(
  board: Board,
  row: number,
  col: number,
  p1: Position,
  p2: Position
): boolean {
  // If it's one of the endpoints, it is walkable
  if (
    (row === p1.row && col === p1.col) ||
    (row === p2.row && col === p2.col)
  ) {
    return true;
  }

  const rows = board.length;
  const cols = board[0].length;

  // If outside of the virtual boundaries [-1, rows] and [-1, cols], not walkable
  if (row < -1 || row > rows || col < -1 || col > cols) {
    return false;
  }

  // Virtual boundary cells are always walkable
  if (row === -1 || row === rows || col === -1 || col === cols) {
    return true;
  }

  // Standard tile inside grid: walkable if it has been removed
  return board[row][col].isRemoved;
}
