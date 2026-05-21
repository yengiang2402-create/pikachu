import { Board } from "../board/board.model";
import { Position } from "@/types/Position";
import { checkLine } from "./checkLine";
import { checkOneCorner } from "./checkOneCorner";
import { checkTwoCorner } from "./checkTwoCorner";

class PathfindingService {
  /**
   * Finds a valid connecting path between two positions on the board.
   * Checks in increasing order of complexity:
   * 1. Straight line (0 corners)
   * 2. L-shape (1 corner)
   * 3. Z/U-shape (2 corners)
   */
  findPath(
    board: Board,
    p1: Position,
    p2: Position
  ): { canConnect: boolean; path: Position[] } {
    // 0 corners
    const lineRes = checkLine(board, p1, p2);
    if (lineRes.canConnect) {
      return lineRes;
    }

    // 1 corner
    const oneCornerRes = checkOneCorner(board, p1, p2);
    if (oneCornerRes.canConnect) {
      return oneCornerRes;
    }

    // 2 corners
    const twoCornerRes = checkTwoCorner(board, p1, p2);
    if (twoCornerRes.canConnect) {
      return twoCornerRes;
    }

    return { canConnect: false, path: [] };
  }
}

export const pathfindingService = new PathfindingService();
