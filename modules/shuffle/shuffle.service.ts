import { Board } from "../board/board.model";
import { Tile } from "@/types/Tile";
import { fisherYates } from "./fisherYates";
import { hintService } from "../hint/hint.service";

// Khử các ô giống nhau nằm liền kề trong danh sách các ô còn hoạt động (active tiles)
function declusterActiveTiles(activeTiles: Tile[]): void {
  const total = activeTiles.length;
  if (total <= 2) return;

  for (let pass = 0; pass < 5; pass++) {
    let swaps = 0;
    for (let i = 0; i < total; i++) {
      const tile1 = activeTiles[i];
      const val1 = tile1.animalId;

      // Tìm xem có ô lân cận (adjacent) nào có cùng animalId không
      let hasAdjacentIdentical = false;
      for (let j = 0; j < total; j++) {
        if (i === j) continue;
        const tile2 = activeTiles[j];
        if (tile2.animalId !== val1) continue;

        const rowDiff = Math.abs(tile1.position.row - tile2.position.row);
        const colDiff = Math.abs(tile1.position.col - tile2.position.col);
        // Kề cạnh nhau trực tiếp
        if ((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)) {
          hasAdjacentIdentical = true;
          break;
        }
      }

      if (hasAdjacentIdentical) {
        // Thử tìm một ô active khác để đổi vị trí
        for (let attempt = 0; attempt < 50; attempt++) {
          const randIdx = Math.floor(Math.random() * total);
          if (randIdx === i) continue;

          const tile3 = activeTiles[randIdx];
          const val3 = tile3.animalId;
          if (val3 === val1) continue;

          // Tạm đổi
          tile1.animalId = val3;
          tile3.animalId = val1;

          // Kiểm tra xem sau khi đổi cả 2 có an toàn không
          const isSafe = (t: Tile) => {
            for (let k = 0; k < total; k++) {
              const other = activeTiles[k];
              if (other === t || other.animalId !== t.animalId) continue;
              const rd = Math.abs(t.position.row - other.position.row);
              const cd = Math.abs(t.position.col - other.position.col);
              if ((rd === 1 && cd === 0) || (rd === 0 && cd === 1)) {
                return false;
              }
            }
            return true;
          };

          if (isSafe(tile1) && isSafe(tile3)) {
            swaps++;
            break;
          } else {
            // Hoàn tác
            tile1.animalId = val1;
            tile3.animalId = val3;
          }
        }
      }
    }
    if (swaps === 0) break;
  }
}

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

      // Khử kề cạnh cho các ô active
      declusterActiveTiles(activeTiles);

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
