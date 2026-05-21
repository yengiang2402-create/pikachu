import { Board } from "../board/board.model";

/**
 * Shifts all active tiles in each column inwards towards the horizontal center.
 * - Top half rows (0 to mid-1) shift down (removed at top, active at bottom).
 * - Bottom half rows (mid to rows-1) shift up (active at top, removed at bottom).
 */
export function collapseCenter(board: Board): Board {
  const rows = board.length;
  const cols = board[0].length;
  const midRow = Math.floor(rows / 2);

  for (let c = 0; c < cols; c++) {
    const columnTiles = [];
    for (let r = 0; r < rows; r++) {
      columnTiles.push(board[r][c]);
    }

    const topHalf = columnTiles.slice(0, midRow);
    const bottomHalf = columnTiles.slice(midRow);

    // Shift down: removed at top, active at bottom
    const activeTop = topHalf.filter((tile) => !tile.isRemoved);
    const removedTop = topHalf.filter((tile) => tile.isRemoved);
    const newTop = [...removedTop, ...activeTop];

    // Shift up: active at top, removed at bottom
    const activeBottom = bottomHalf.filter((tile) => !tile.isRemoved);
    const removedBottom = bottomHalf.filter((tile) => tile.isRemoved);
    const newBottom = [...activeBottom, ...removedBottom];

    const newColumn = [...newTop, ...newBottom];

    newColumn.forEach((tile, r) => {
      tile.position.row = r;
      board[r][c] = tile;
    });
  }

  return board;
}
