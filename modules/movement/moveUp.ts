import { Board } from "../board/board.model";

/**
 * Shifts all active tiles in each column upwards, pushing removed tiles to the bottom.
 * Updates row coordinates accordingly.
 */
export function moveUp(board: Board): Board {
  const rows = board.length;
  const cols = board[0].length;

  for (let c = 0; c < cols; c++) {
    const columnTiles = [];
    for (let r = 0; r < rows; r++) {
      columnTiles.push(board[r][c]);
    }

    const activeTiles = columnTiles.filter((tile) => !tile.isRemoved);
    const removedTiles = columnTiles.filter((tile) => tile.isRemoved);

    const newColumn = [...activeTiles, ...removedTiles];

    newColumn.forEach((tile, r) => {
      tile.position.row = r;
      board[r][c] = tile;
    });
  }

  return board;
}
