import React from "react";

interface HintButtonProps {
  onClick: () => void;
  hintsLeft: number;
  disabled?: boolean;
}

export const HintButton: React.FC<HintButtonProps> = ({
  onClick,
  hintsLeft,
  disabled,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/30 hover:border-yellow-400 hover:from-yellow-500/20 hover:to-amber-500/20 text-yellow-300 font-bold rounded-xl sm:rounded-2xl transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none hover:shadow-lg hover:shadow-yellow-500/15 cursor-pointer backdrop-blur-md select-none text-xs sm:text-sm active:scale-95"
    >
      <span className="text-sm sm:text-base animate-bounce">💡</span>
      <span>GỢI Ý</span>
      <span className="bg-yellow-400 text-zinc-950 font-black px-2 py-0.5 rounded-full text-[10px] sm:text-xs shadow-inner">
        {hintsLeft}
      </span>
    </button>
  );
};
