import { Board } from "../board/board.model";
import { Position } from "@/types/Position";
import { isCellEmpty } from "./utils";
import { checkLine } from "./checkLine";

/**
 * Checks if two positions can be connected with exactly one corner (L-shape).
 * There are two possible corner coordinates:
 * Corner 1: (p1.row, p2.col)
 * Corner 2: (p2.row, p1.col)
 */
export function checkOneCorner(
  board: Board,
  p1: Position,
  p2: Position
): { canConnect: boolean; path: Position[] } {
  // If they are on the same row or column, 1 corner is not applicable (it would be a straight line)
  if (p1.row === p2.row || p1.col === p2.col) {
    return { canConnect: false, path: [] };
  }

  // Corner 1: (p1.row, p2.col)
  const c1: Position = { row: p1.row, col: p2.col };
  // Corner 2: (p2.row, p1.col)
  const c2: Position = { row: p2.row, col: p1.col };

  // Evaluate Corner 1
  if (isCellEmpty(board, c1.row, c1.col, p1, p2)) {
    const line1 = checkLine(board, p1, c1);
    const line2 = checkLine(board, c1, p2);
    if (line1.canConnect && line2.canConnect) {
      return { canConnect: true, path: [p1, c1, p2] };
    }
  }

  // Evaluate Corner 2
  if (isCellEmpty(board, c2.row, c2.col, p1, p2)) {
    const line1 = checkLine(board, p1, c2);
    const line2 = checkLine(board, c2, p2);
    if (line1.canConnect && line2.canConnect) {
      return { canConnect: true, path: [p1, c2, p2] };
    }
  }

  return { canConnect: false, path: [] };
}
