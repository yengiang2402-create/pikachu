import { Board } from "../board/board.model";

/**
 * Splits the board vertically in the center.
 * - Left half columns (0 to mid-1) shift left.
 * - Right half columns (mid to cols-1) shift right.
 */
export function verticalSplit(board: Board): Board {
  const rows = board.length;
  const cols = board[0].length;
  const midCol = Math.floor(cols / 2);

  for (let r = 0; r < rows; r++) {
    const currentRow = board[r];
    const leftHalf = currentRow.slice(0, midCol);
    const rightHalf = currentRow.slice(midCol);

    // Shift left: active left, removed right
    const activeLeft = leftHalf.filter((tile) => !tile.isRemoved);
    const removedLeft = leftHalf.filter((tile) => tile.isRemoved);
    const newLeft = [...activeLeft, ...removedLeft];

    // Shift right: removed left, active right
    const activeRight = rightHalf.filter((tile) => !tile.isRemoved);
    const removedRight = rightHalf.filter((tile) => tile.isRemoved);
    const newRight = [...removedRight, ...activeRight];

    const newRow = [...newLeft, ...newRight];

    newRow.forEach((tile, c) => {
      tile.position.col = c;
      board[r][c] = tile;
    });
  }

  return board;
}
