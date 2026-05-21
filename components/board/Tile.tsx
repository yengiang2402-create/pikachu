import React from "react";
import { Tile as TileType } from "@/types/Tile";
import { ANIMAL_MAP } from "@/constants/animals";

interface TileProps {
  tile: TileType;
  onClick: () => void;
  isHinted: boolean;
}

export const Tile: React.FC<TileProps> = ({ tile, onClick, isHinted }) => {
  const info = ANIMAL_MAP[tile.animalId];

  if (tile.isRemoved) {
    return (
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 opacity-0 pointer-events-none" />
    );
  }

  const baseStyle =
    "relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 cursor-pointer select-none overflow-hidden shadow-md active:scale-90";

  const selectedStyle = tile.isSelected
    ? "scale-95 border-white bg-white/40 shadow-lg shadow-white/50 ring-2 ring-white"
    : `${info.bgColor} ${info.borderColor} hover:scale-105 hover:brightness-125 hover:shadow-lg`;

  const hintStyle =
    isHinted && !tile.isSelected
      ? "animate-pulse ring-4 ring-yellow-300 border-yellow-300 shadow-xl shadow-yellow-400/60 brightness-125 scale-105"
      : "";

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${selectedStyle} ${hintStyle}`}
      style={{ outline: "none" }}
    >
      {/* Shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/20 pointer-events-none rounded-xl" />

      {/* Glow when selected */}
      {tile.isSelected && (
        <div className="absolute inset-0 bg-white/20 blur-md pointer-events-none animate-pulse" />
      )}

      {/* Emoji icon only – no label */}
      <span className="text-2xl sm:text-3xl lg:text-4xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] select-none relative z-10">
        {info.char}
      </span>
    </button>
  );
};
