import { Board } from "../board/board.model";
import { Tile } from "@/types/Tile";
import { pathfindingService } from "../pathfinding/pathfinding.service";

/**
 * Searches the board for any valid matching pair of active tiles.
 * Returns the first matching pair [Tile, Tile] found, or null if no valid moves remain.
 */
export function findHint(board: Board): [Tile, Tile] | null {
  const activeTiles = board.flat().filter((tile) => !tile.isRemoved);

  // Scan all pairs of active tiles
  for (let i = 0; i < activeTiles.length; i++) {
    for (let j = i + 1; j < activeTiles.length; j++) {
      const t1 = activeTiles[i];
      const t2 = activeTiles[j];

      // Only check if they have the same animal ID
      if (t1.animalId === t2.animalId) {
        const { canConnect } = pathfindingService.findPath(
          board,
          t1.position,
          t2.position
        );

        if (canConnect) {
          return [t1, t2];
        }
      }
    }
  }

  return null;
}
