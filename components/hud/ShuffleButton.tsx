import React from "react";

interface ShuffleButtonProps {
  onClick: () => void;
  shufflesLeft: number;
  disabled?: boolean;
}

export const ShuffleButton: React.FC<ShuffleButtonProps> = ({
  onClick,
  shufflesLeft,
  disabled,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 hover:border-indigo-400 hover:from-indigo-500/20 hover:to-purple-500/20 text-indigo-300 font-bold rounded-xl sm:rounded-2xl transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none hover:shadow-lg hover:shadow-indigo-500/15 cursor-pointer backdrop-blur-md select-none text-xs sm:text-sm active:scale-95"
    >
      <span className="text-sm sm:text-base animate-bounce">🔁</span>
      <span>ĐỔI VỊ TRÍ</span>
      <span className="bg-indigo-400 text-zinc-950 font-black px-2 py-0.5 rounded-full text-[10px] sm:text-xs shadow-inner">
        {shufflesLeft}
      </span>
    </button>
  );
};
