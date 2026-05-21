import { Board } from "../board/board.model";
import { moveLeft } from "./moveLeft";
import { moveRight } from "./moveRight";
import { moveUp } from "./moveUp";
import { moveDown } from "./moveDown";
import { verticalSplit } from "./verticalSplit";
import { horizontalSplit } from "./horizontalSplit";
import { collapseCenter } from "./collapseCenter";

const BEHAVIORS = [
  moveLeft,
  moveRight,
  moveUp,
  moveDown,
  verticalSplit,
  horizontalSplit,
  collapseCenter,
];

/**
 * Randomly selects one of the active movement behaviors (Left, Right, Up, Down,
 * Vertical Split, Horizontal Split, Collapse Center) and applies it.
 */
export function randomBehavior(board: Board): Board {
  const randomIndex = Math.floor(Math.random() * BEHAVIORS.length);
  const selectedBehavior = BEHAVIORS[randomIndex];
  return selectedBehavior(board);
}
