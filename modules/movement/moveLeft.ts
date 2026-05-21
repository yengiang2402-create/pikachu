import { Board } from "../board/board.model";

/**
 * Shifts all active tiles in each row to the left, pushing removed tiles to the right.
 * Updates the column coordinates accordingly.
 */
export function moveLeft(board: Board): Board {
  const rows = board.length;

  for (let r = 0; r < rows; r++) {
    const currentRow = board[r];
    const activeTiles = currentRow.filter((tile) => !tile.isRemoved);
    const removedTiles = currentRow.filter((tile) => tile.isRemoved);

    const newRow = [...activeTiles, ...removedTiles];

    // Write back and update column references
    newRow.forEach((tile, c) => {
      tile.position.col = c;
      board[r][c] = tile;
    });
  }

  return board;
}
