import React from "react";
import { Board } from "@/modules/board/board.model";
import { Tile } from "./Tile";
import { Position } from "@/types/Position";

interface GameBoardProps {
  board: Board;
  onTileClick: (row: number, col: number) => void;
  connectingPath: Position[] | null;
  hintTiles: [Position, Position] | null;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  onTileClick,
  connectingPath,
  hintTiles,
}) => {
  if (board.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-[400px] border border-white/5 bg-white/5 rounded-3xl backdrop-blur-xl">
        <span className="text-white/40 text-lg uppercase tracking-wider font-semibold">
          No Board Loaded
        </span>
      </div>
    );
  }

  const rows = board.length;
  const cols = board[0].length;

  // Helper to calculate percentage-based coordinates for the connection line
  const getPercentCoord = (pos: Position) => {
    const x = ((pos.col + 0.5) / cols) * 100;
    const y = ((pos.row + 0.5) / rows) * 100;
    return `${x}% ${y}%`;
  };

  const svgPathData = connectingPath
    ? `M ${connectingPath.map(getPercentCoord).join(" L ")}`
    : "";

  return (
    <div className="relative w-full max-w-5xl mx-auto p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl backdrop-blur-xl select-none">
      {/* Dynamic Grid Layout */}
      <div
        className="grid gap-2 sm:gap-3"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {board.map((row, r) =>
          row.map((tile, c) => {
            const isHinted =
              hintTiles !== null &&
              ((hintTiles[0].row === r && hintTiles[0].col === c) ||
                (hintTiles[1].row === r && hintTiles[1].col === c));

            return (
              <Tile
                key={tile.id}
                tile={tile}
                isHinted={isHinted}
                onClick={() => onTileClick(r, c)}
              />
            );
          })
        )}
      </div>

      {/* SVG Laser-Match Connection Line Overlay */}
      {connectingPath && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-50 overflow-visible"
          style={{ width: "100%", height: "100%" }}
        >
          {/* Neon outer glow */}
          <path
            d={svgPathData}
            fill="none"
            stroke="#f43f5e"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-pulse drop-shadow-[0_0_8px_#f43f5e] opacity-90"
          />
          {/* Neon inner glow */}
          <path
            d={svgPathData}
            fill="none"
            stroke="#ec4899"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-[0_0_4px_#ec4899] opacity-95"
          />
          {/* Core white laser beam */}
          <path
            d={svgPathData}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
};
