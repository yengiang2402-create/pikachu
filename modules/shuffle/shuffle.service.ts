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
        activeTiles[0].animalId = activeTiles[1].animalId;
      }
      return board;
    }

    // Partial shuffle: only swap ~40% of tiles so the board stays recognizable
    // This makes the game less disorienting while still breaking deadlocks.
    const partialShuffle = (tiles: typeof activeTiles): void => {
      const total = tiles.length;
      const swapCount = Math.max(2, Math.floor(total * 0.4));
      // Pick swapCount random pairs and swap their animalIds
      for (let i = 0; i < swapCount; i++) {
        const a = Math.floor(Math.random() * total);
        let b = Math.floor(Math.random() * total);
        while (b === a) b = Math.floor(Math.random() * total);
        const tmp = tiles[a].animalId;
        tiles[a].animalId = tiles[b].animalId;
        tiles[b].animalId = tmp;
      }
    };

    let attempts = 0;

    // Retry up to 100 times to guarantee there is a valid match
    while (attempts < 100) {
      partialShuffle(activeTiles);

    

      // Verify that at least one valid connection exists
      const hasValidMove = hintService.getHint(board) !== null;
      if (hasValidMove) {
        break;
      }

      attempts++;
    }

    return board;
  }
}

export const shuffleService = new ShuffleService();
