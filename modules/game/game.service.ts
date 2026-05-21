import { Board } from "../board/board.model";
import { boardService } from "../board/board.service";
import { levelService } from "../level/level.service";
import { shuffleService } from "../shuffle/shuffle.service";
import { hintService } from "../hint/hint.service";
import { scoreService } from "../score/score.service";
import { GameState } from "./game.state";

class GameService {
  /**
   * Initializes the GameState for a given level.
   */
  initLevel(level: number, currentScore = 0): GameState {
    const config = levelService.getLevelConfig(level);
    const board = boardService.createBoard(level);
    const highScore = scoreService.getHighScore();

    // Ensure the board is solvable right at the start
    shuffleService.shuffle(board);

    return {
      board,
      level,
      score: currentScore,
      highScore,
      timeLeft: config.time,
      hintsLeft: config.hint,
      shufflesLeft: level + 4, // Level 1 = 5 shuffles, Level 9 = 13 shuffles
      status: "PLAYING",
      selectedTile: null,
      connectingPath: null,
    };
  }

  /**
   * Verifies if any valid matches remain on the board.
   * If none exist, shuffles the board and notifies that an auto-shuffle occurred.
   */
  ensureSolvable(board: Board): { board: Board; autoShuffled: boolean } {
    const activeTiles = board.flat().filter((tile) => !tile.isRemoved);
    if (activeTiles.length === 0) {
      return { board, autoShuffled: false };
    }

    const hasMoves = hintService.getHint(board) !== null;
    if (!hasMoves) {
      const newBoard = shuffleService.shuffle(board);
      return { board: newBoard, autoShuffled: true };
    }

    return { board, autoShuffled: false };
  }
}

export const gameService = new GameService();
