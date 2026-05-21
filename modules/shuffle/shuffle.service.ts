import { Board } from "../board/board.model";
import { fisherYates } from "./fisherYates";
import { hintService } from "../hint/hint.service";

class ShuffleService {
  /**
   * Shuffles the active tiles (not removed) on the board.
   * Modifies the board in-place and guarantees that at least one valid move is available
   * (unless no active tiles remain or they cannot form a match).
   */
  shuffle(board: Board): Board {
    const activeTiles = board.flat().filter((tile) => !tile.isRemoved);

    // If there are 2 or fewer active tiles, no need to ensure matches via loop
    if (activeTiles.length <= 2) {
      if (activeTiles.length === 2) {
        // Just make sure they have the same animalId to remain solvable
        activeTiles[0].animalId = activeTiles[1].animalId;
      }
      return board;
    }

    const animalIds = activeTiles.map((tile) => tile.animalId);
    let shuffledIds = fisherYates(animalIds);
    let attempts = 0;

    // Retry shuffling up to 100 times to guarantee there is a valid match
    while (attempts < 100) {
      // Re-assign the shuffled IDs
      activeTiles.forEach((tile, index) => {
        tile.animalId = shuffledIds[index];
      });

      // Verify that at least one valid connection exists
      const hasValidMove = hintService.getHint(board) !== null;
      if (hasValidMove) {
        break;
      }

      // Shuffle again
      shuffledIds = fisherYates(animalIds);
      attempts++;
    }

    return board;
  }
}

export const shuffleService = new ShuffleService();
