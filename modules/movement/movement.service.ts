import { Board } from "../board/board.model";
import { MovementType } from "@/types/Level";
import { moveLeft } from "./moveLeft";
import { moveRight } from "./moveRight";
import { moveUp } from "./moveUp";
import { moveDown } from "./moveDown";
import { verticalSplit } from "./verticalSplit";
import { horizontalSplit } from "./horizontalSplit";
import { collapseCenter } from "./collapseCenter";
import { randomBehavior } from "./randomBehavior";

class MovementService {
  /**
   * Applies the corresponding movement/shift algorithm to the board
   * based on the level's MovementType config.
   */
  applyMovement(board: Board, type: MovementType): Board {
    switch (type) {
      case "STATIC":
        return board;
      case "LEFT":
        return moveLeft(board);
      case "RIGHT":
        return moveRight(board);
      case "UP":
        return moveUp(board);
      case "DOWN":
        return moveDown(board);
      case "VERTICAL_SPLIT":
        return verticalSplit(board);
      case "HORIZONTAL_SPLIT":
        return horizontalSplit(board);
      case "COLLAPSE_CENTER":
        return collapseCenter(board);
      case "RANDOM":
        return randomBehavior(board);
      default:
        return board;
    }
  }
}

export const movementService = new MovementService();
