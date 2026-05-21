import { Board } from "../board/board.model";
import { Tile } from "@/types/Tile";
import { findHint } from "./findHint";

class HintService {
  /**
   * Returns a valid matching pair [Tile, Tile] if one exists, otherwise returns null.
   */
  getHint(board: Board): [Tile, Tile] | null {
    return findHint(board);
  }
}

export const hintService = new HintService();
