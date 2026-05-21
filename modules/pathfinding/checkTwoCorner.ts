import { Board } from "../board/board.model";
import { Position } from "@/types/Position";
import { isCellEmpty } from "./utils";
import { checkLine } from "./checkLine";
import { checkOneCorner } from "./checkOneCorner";

/**
 * Checks if two positions can be connected with exactly two corners (Z-shape or U-shape).
 * It scans all horizontal and vertical bridge lines passing through p1.
 */
export function checkTwoCorner(
  board: Board,
  p1: Position,
  p2: Position
): { canConnect: boolean; path: Position[] } {
  const rows = board.length;
  const cols = board[0].length;

  // 1. Scan horizontally along p1's row (col goes from -1 to cols)
  for (let c = -1; c <= cols; c++) {
    const C: Position = { row: p1.row, col: c };

    // Skip if C is identical to p1 or p2
    if (
      (C.row === p1.row && C.col === p1.col) ||
      (C.row === p2.row && C.col === p2.col)
    ) {
      continue;
    }

    // C must be empty
    if (isCellEmpty(board, C.row, C.col, p1, p2)) {
      // Check if p1 can connect to C via a straight line
      const lineCheck = checkLine(board, p1, C);
      if (lineCheck.canConnect) {
        // Check if C can connect to p2 via one corner
        const cornerCheck = checkOneCorner(board, C, p2);
        if (cornerCheck.canConnect && cornerCheck.path.length === 3) {
          return {
            canConnect: true,
            path: [p1, C, cornerCheck.path[1], p2],
          };
        }
      }
    }
  }

  // 2. Scan vertically along p1's column (row goes from -1 to rows)
  for (let r = -1; r <= rows; r++) {
    const C: Position = { row: r, col: p1.col };

    // Skip if C is identical to p1 or p2
    if (
      (C.row === p1.row && C.col === p1.col) ||
      (C.row === p2.row && C.col === p2.col)
    ) {
      continue;
    }

    // C must be empty
    if (isCellEmpty(board, C.row, C.col, p1, p2)) {
      // Check if p1 can connect to C via a straight line
      const lineCheck = checkLine(board, p1, C);
      if (lineCheck.canConnect) {
        // Check if C can connect to p2 via one corner
        const cornerCheck = checkOneCorner(board, C, p2);
        if (cornerCheck.canConnect && cornerCheck.path.length === 3) {
          return {
            canConnect: true,
            path: [p1, C, cornerCheck.path[1], p2],
          };
        }
      }
    }
  }

  return { canConnect: false, path: [] };
}
