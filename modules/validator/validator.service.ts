import { Board } from "../board/board.model";
import { Tile } from "@/types/Tile";
import { Position } from "@/types/Position";
import { pathfindingService } from "../pathfinding/pathfinding.service";

class ValidatorService {
  /**
   * Validates if two selected tiles form a correct matching pair.
   * Requirements:
   * 1. The two tiles must be different.
   * 2. Both tiles must still be on the board (!isRemoved).
   * 3. Both tiles must represent the same animal ID (animalId).
   * 4. There must be a valid path with <= 2 corners between them.
   */
  validateMatch(
    board: Board,
    t1: Tile,
    t2: Tile
  ): { isValid: boolean; path: Position[] } {
    // 1. Must not be the exact same tile
    if (t1.id === t2.id) {
      return { isValid: false, path: [] };
    }

    // 2. Both tiles must be active
    if (t1.isRemoved || t2.isRemoved) {
      return { isValid: false, path: [] };
    }

    // 3. Animal IDs must match
    if (t1.animalId !== t2.animalId) {
      return { isValid: false, path: [] };
    }

    // 4. Check connection path
    const pathResult = pathfindingService.findPath(
      board,
      t1.position,
      t2.position
    );

    return {
      isValid: pathResult.canConnect,
      path: pathResult.path,
    };
  }
}

export const validatorService = new ValidatorService();
