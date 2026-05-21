import React from "react";

interface TimerBarProps {
  timeLeft: number;
  totalTime: number;
}

export const TimerBar: React.FC<TimerBarProps> = ({ timeLeft, totalTime }) => {
  const percentage = Math.max(0, Math.min(100, (timeLeft / totalTime) * 100));

  // Dynamic colors matching remaining time
  let barGradient = "from-emerald-400 to-teal-500 shadow-emerald-500/40";
  if (percentage < 25) {
    barGradient = "from-rose-500 to-red-600 shadow-red-500/60 animate-pulse";
  } else if (percentage < 55) {
    barGradient = "from-amber-400 to-orange-500 shadow-orange-500/40";
  }

  return (
    <div className="flex flex-col items-center justify-between h-full bg-white/5 border border-white/10 rounded-2xl p-2 sm:p-3 backdrop-blur-xl shadow-xl w-12 sm:w-16">
      {/* Label */}
      <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-extrabold text-white/50 writing-mode-vertical select-none py-1">
        TIMER
      </span>

      {/* Vertical Bar track */}
      <div className="flex-1 w-2.5 sm:w-4 bg-zinc-950/80 rounded-full my-4 overflow-hidden relative border border-white/5 shadow-inner">
        <div
          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${barGradient} rounded-full transition-all duration-1000 shadow-lg`}
          style={{ height: `${percentage}%` }}
        />
      </div>

      {/* Numeric time display */}
      <div className="bg-zinc-950/80 border border-white/10 rounded-lg py-1 w-full text-center shadow-md">
        <span className="text-[9px] sm:text-xs font-black text-white/90 font-mono">
          {timeLeft}s
        </span>
      </div>
    </div>
  );
};
