import { Board } from "../board/board.model";

/**
 * Shifts all active tiles in each row to the right, pushing removed tiles to the left.
 * Updates column coordinates accordingly.
 */
export function moveRight(board: Board): Board {
  const rows = board.length;

  for (let r = 0; r < rows; r++) {
    const currentRow = board[r];
    const activeTiles = currentRow.filter((tile) => !tile.isRemoved);
    const removedTiles = currentRow.filter((tile) => tile.isRemoved);

    // Removed tiles (empty spaces) on the left, active tiles on the right
    const newRow = [...removedTiles, ...activeTiles];

    newRow.forEach((tile, c) => {
      tile.position.col = c;
      board[r][c] = tile;
    });
  }

  return board;
}
