import { Board } from "../board/board.model";
import { Position } from "@/types/Position";
import { isCellEmpty } from "./utils";

/**
 * Checks if two positions can be connected with a straight horizontal or vertical line.
 * All intermediate cells must be walkable (empty or removed).
 */
export function checkLine(
  board: Board,
  p1: Position,
  p2: Position
): { canConnect: boolean; path: Position[] } {
  // If they don't share a row or column, a straight line is impossible
  if (p1.row !== p2.row && p1.col !== p2.col) {
    return { canConnect: false, path: [] };
  }

  // Horizontal line check (same row)
  if (p1.row === p2.row) {
    const r = p1.row;
    const minCol = Math.min(p1.col, p2.col);
    const maxCol = Math.max(p1.col, p2.col);

    for (let c = minCol + 1; c < maxCol; c++) {
      if (!isCellEmpty(board, r, c, p1, p2)) {
        return { canConnect: false, path: [] };
      }
    }
    return { canConnect: true, path: [p1, p2] };
  }

  // Vertical line check (same column)
  if (p1.col === p2.col) {
    const c = p1.col;
    const minRow = Math.min(p1.row, p2.row);
    const maxRow = Math.max(p1.row, p2.row);

    for (let r = minRow + 1; r < maxRow; r++) {
      if (!isCellEmpty(board, r, c, p1, p2)) {
        return { canConnect: false, path: [] };
      }
    }
    return { canConnect: true, path: [p1, p2] };
  }

  return { canConnect: false, path: [] };
}
