import { useState, useEffect, useCallback, useRef } from "react";
import { GameState, GameStatus } from "./game.state";
import { gameService } from "./game.service";
import { validatorService } from "../validator/validator.service";
import { movementService } from "../movement/movement.service";
import { levelService } from "../level/level.service";
import { scoreService } from "../score/score.service";
import { shuffleService } from "../shuffle/shuffle.service";
import { hintService } from "../hint/hint.service";
import { Position } from "@/types/Position";

/**
 * Web Audio API synthesizer for sound effects.
 * Avoids any external asset loading errors while delivering delightful micro-animations.
 */
function playSound(type: "select" | "match" | "fail" | "victory" | "gameover" | "levelUp" | "shuffle", enabled: boolean = true) {
  if (!enabled) return;
  if (typeof window === "undefined") return;
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return;

  try {
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === "select") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === "match") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === "fail") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.linearRampToValueAtTime(75, now + 0.2);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === "levelUp") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now); // A4
      osc.frequency.setValueAtTime(554.37, now + 0.1); // C#5
      osc.frequency.setValueAtTime(659.25, now + 0.2); // E5
      osc.frequency.setValueAtTime(880, now + 0.3); // A5
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
    } else if (type === "victory") {
      // Triumph arpeggio
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      osc.frequency.setValueAtTime(1046.50, now + 0.3);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
      osc.start(now);
      osc.stop(now + 0.6);
    } else if (type === "gameover") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.6);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
      osc.start(now);
      osc.stop(now + 0.6);
    } else if (type === "shuffle") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.linearRampToValueAtTime(600, now + 0.2);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (e) {
    // Ignore audio context block errors from browser
  }
}

/**
 * Premium Pikachu Game Engine Hook.
 * Contains all state management, countdown intervals, sound-effects triggering,
 * selection and grid manipulation, scores, auto-solvability checks, shuffles, and hints.
 */
export function usePikachuGame() {
  const [state, setState] = useState<GameState>(() => ({
    board: [],
    level: 1,
    score: 0,
    highScore: 0,
    timeLeft: 180,
    hintsLeft: 3,
    shufflesLeft: 10,
    status: "START",
    selectedTile: null,
    connectingPath: null,
  }));

  const [hintTiles, setHintTiles] = useState<[Position, Position] | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2500);
  }, []);

  const totalLevelTime = useRef(180);

  // Timer Effect
  useEffect(() => {
    if (state.status !== "PLAYING") return;

    const timer = setInterval(() => {
      setState((prev) => {
        if (prev.timeLeft <= 1) {
          clearInterval(timer);
          playSound("gameover", soundEnabled);
          scoreService.saveHighScore(prev.score);
          return {
            ...prev,
            timeLeft: 0,
            status: "GAME_OVER",
            highScore: Math.max(prev.highScore, prev.score),
          };
        }
        return {
          ...prev,
          timeLeft: prev.timeLeft - 1,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.status, soundEnabled]);

  // Load High Score on Mount
  useEffect(() => {
    setState((prev) => ({
      ...prev,
      highScore: scoreService.getHighScore(),
    }));
  }, []);

  // Action: Start Game / New Game (level 1)
  const startGame = useCallback(() => {
    const nextState = gameService.initLevel(1, 0);
    const config = levelService.getLevelConfig(1);
    totalLevelTime.current = config.time;
    setState(nextState);
    setHintTiles(null);
    playSound("select", soundEnabled);
  }, [soundEnabled]);

  // Action: Load Next Level
  const nextLevel = useCallback(() => {
    const maxLevel = levelService.getMaxLevel();
    if (state.level === maxLevel) {
      playSound("victory", soundEnabled);
      scoreService.saveHighScore(state.score);
      setState((prev) => ({
        ...prev,
        status: "VICTORY",
      }));
      return;
    }

    const nextLvl = state.level + 1;
    const config = levelService.getLevelConfig(nextLvl);
    totalLevelTime.current = config.time;
    const nextState = gameService.initLevel(nextLvl, state.score);
    setState(nextState);
    setHintTiles(null);
    playSound("levelUp", soundEnabled);
  }, [state.level, state.score, soundEnabled]);

  // Action: Pause / Resume Game
  const pauseGame = useCallback(() => {
    setState((prev) => {
      if (prev.status === "PLAYING") {
        playSound("select", soundEnabled);
        return { ...prev, status: "PAUSED" };
      }
      if (prev.status === "PAUSED") {
        playSound("select", soundEnabled);
        return { ...prev, status: "PLAYING" };
      }
      return prev;
    });
  }, [soundEnabled]);

  // Action: Manual Shuffle Button Click
  const manualShuffle = useCallback(() => {
    if (state.status !== "PLAYING" || state.connectingPath !== null) return;
    if (state.shufflesLeft <= 0) {
      showToast("Hết lượt đổi vị trí!");
      playSound("fail", soundEnabled);
      return;
    }

    setState((prev) => {
      // Reset current selections
      const clearedBoard = prev.board.map((row) =>
        row.map((t) => ({ ...t, isSelected: false }))
      );

      let shuffledBoard = shuffleService.shuffle(clearedBoard);
      let currentShufflesLeft = prev.shufflesLeft - 1;
      let nextStatus = prev.status;

      let hasMoves = hintService.getHint(shuffledBoard) !== null;
      if (!hasMoves) {
        // If manual shuffle has no moves, try auto-shuffling if we still have shuffles left
        while (!hasMoves && currentShufflesLeft > 0) {
          shuffledBoard = shuffleService.shuffle(shuffledBoard);
          currentShufflesLeft--;
          hasMoves = hintService.getHint(shuffledBoard) !== null;
        }

        if (!hasMoves) {
          nextStatus = "GAME_OVER";
          playSound("gameover", soundEnabled);
          showToast("Không còn nước đi và đã hết lượt đổi vị trí!");
        } else {
          showToast("Đã đảo vị trí các ô!");
          playSound("shuffle", soundEnabled);
        }
      } else {
        showToast("Đã đảo vị trí các ô!");
        playSound("shuffle", soundEnabled);
      }

      return {
        ...prev,
        board: shuffledBoard,
        selectedTile: null,
        shufflesLeft: currentShufflesLeft,
        status: nextStatus,
      };
    });
    setHintTiles(null);
  }, [state.status, state.connectingPath, state.shufflesLeft, showToast, soundEnabled]);

  // Action: Use Hint Button Click
  const useHint = useCallback(() => {
    if (state.status !== "PLAYING" || state.connectingPath !== null) return;
    if (state.hintsLeft <= 0) {
      showToast("Hết lượt gợi ý!");
      playSound("fail", soundEnabled);
      return;
    }

    const hint = hintService.getHint(state.board);
    if (!hint) {
      showToast("Không tìm thấy nước đi nào hợp lệ!");
      playSound("fail", soundEnabled);
      return;
    }

    const [t1, t2] = hint;
    setHintTiles([t1.position, t2.position]);
    playSound("select", soundEnabled);

    setState((prev) => ({
      ...prev,
      hintsLeft: prev.hintsLeft - 1,
    }));

    // Auto-clear hint highlight after 4 seconds
    setTimeout(() => {
      setHintTiles((prevHint) => {
        if (
          prevHint &&
          prevHint[0].row === t1.position.row &&
          prevHint[0].col === t1.position.col
        ) {
          return null;
        }
        return prevHint;
      });
    }, 4000);
  }, [state.status, state.connectingPath, state.hintsLeft, state.board, showToast, soundEnabled]);

  // Action: Handle Tile Click
  const handleTileClick = useCallback((row: number, col: number) => {
    if (state.status !== "PLAYING" || state.connectingPath !== null) return;

    const clickedTile = state.board[row][col];
    if (clickedTile.isRemoved) return;

    // Clear active hint highlights on manual click
    setHintTiles(null);

    setState((prev) => {
      const board = prev.board.map((r) => r.map((t) => ({ ...t })));
      const selected = prev.selectedTile;

      // 1. Re-clicked selected tile -> Unselect
      if (selected && selected.row === row && selected.col === col) {
        board[row][col].isSelected = false;
        playSound("select", soundEnabled);
        return {
          ...prev,
          board,
          selectedTile: null,
        };
      }

      // 2. Select first tile
      if (!selected) {
        board[row][col].isSelected = true;
        playSound("select", soundEnabled);
        return {
          ...prev,
          board,
          selectedTile: { row, col },
        };
      }

      // 3. Select second tile
      const t1 = board[selected.row][selected.col];
      const t2 = board[row][col];

      const matchCheck = validatorService.validateMatch(board, t1, t2);

      if (matchCheck.isValid && matchCheck.path.length > 0) {
        playSound("match", soundEnabled);
        t1.isSelected = true;
        t2.isSelected = true;

        // Trigger transition timeline: display connection path, then shift/update board
        setTimeout(() => {
          setState((stateAfterMatch) => {
            const nextBoard = stateAfterMatch.board.map((r) =>
              r.map((t) => ({ ...t }))
            );
            const cell1 = nextBoard[selected.row][selected.col];
            const cell2 = nextBoard[row][col];

            // Match successfully: remove and clean select states
            cell1.isRemoved = true;
            cell2.isRemoved = true;
            cell1.isSelected = false;
            cell2.isSelected = false;

            // Apply direction shifts
            const lvlConfig = levelService.getLevelConfig(
              stateAfterMatch.level
            );
            let shiftedBoard = movementService.applyMovement(
              nextBoard,
              lvlConfig.movement
            );

            // Calculate scoring
            const addedScore = scoreService.calculateScore(
              stateAfterMatch.level
            );
            const nextScore = stateAfterMatch.score + addedScore;
            scoreService.saveHighScore(nextScore);

            // Win or Progression checks
            const activeTiles = shiftedBoard
              .flat()
              .filter((tile) => !tile.isRemoved);
            let nextStatus = stateAfterMatch.status;
            let currentShufflesLeft = stateAfterMatch.shufflesLeft;

            if (activeTiles.length === 0) {
              const maxLvl = levelService.getMaxLevel();
              if (stateAfterMatch.level === maxLvl) {
                nextStatus = "VICTORY";
                playSound("victory", soundEnabled);
              } else {
                nextStatus = "LEVEL_COMPLETED";
                playSound("levelUp", soundEnabled);
              }
            } else {
              // Guarantee solvability check
              let hasMoves = hintService.getHint(shiftedBoard) !== null;
              if (!hasMoves) {
                while (!hasMoves && currentShufflesLeft > 0) {
                  shiftedBoard = shuffleService.shuffle(shiftedBoard);
                  currentShufflesLeft = currentShufflesLeft - 1;
                  hasMoves = hintService.getHint(shiftedBoard) !== null;
                  if (hasMoves) {
                    showToast("Không còn nước đi! Tự động đổi vị trí.");
                    playSound("shuffle", soundEnabled);
                  }
                }

                if (!hasMoves) {
                  // Still no moves and 0 shuffles left -> Game Over
                  nextStatus = "GAME_OVER";
                  playSound("gameover", soundEnabled);
                  showToast("Không còn nước đi và đã hết lượt đổi vị trí!");
                }
              }
            }

            return {
              ...stateAfterMatch,
              board: shiftedBoard,
              score: nextScore,
              highScore: Math.max(stateAfterMatch.highScore, nextScore),
              connectingPath: null,
              selectedTile: null,
              shufflesLeft: currentShufflesLeft,
              status: nextStatus,
            };
          });
        }, 400); // 400ms duration for match connection line display

        return {
          ...prev,
          board,
          connectingPath: matchCheck.path,
        };
      } else {
        // Invalid match -> Unselect t1, select t2
        board[selected.row][selected.col].isSelected = false;
        board[row][col].isSelected = true;
        playSound("fail", soundEnabled);
        return {
          ...prev,
          board,
          selectedTile: { row, col },
        };
      }
    });
  }, [state.status, state.connectingPath, state.board, showToast, soundEnabled]);

  return {
    ...state,
    totalLevelTime: totalLevelTime.current,
    hintTiles,
    toastMessage,
    soundEnabled,
    setSoundEnabled,
    startGame,
    nextLevel,
    pauseGame,
    manualShuffle,
    useHint,
    handleTileClick,
  };
}
