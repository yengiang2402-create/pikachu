"use client";

import React, { useEffect } from "react";
import { usePikachuGame } from "@/modules/game/game.controller";
import { GameBoard } from "../board/GameBoard";
import { TimerBar } from "./TimerBar";
import { HintButton } from "./HintButton";
import { ShuffleButton } from "./ShuffleButton";

export const HUD: React.FC = () => {
    const {
        board,
        status,
        level,
        score,
        highScore,
        shufflesLeft,
        hintsLeft,
        timeLeft,
        totalLevelTime,
        connectingPath,
        hintTiles,
        toastMessage,
        startGame,
        pauseGame,
        nextLevel,
        manualShuffle,
        useHint,
        handleTileClick,
        soundEnabled,
        setSoundEnabled
    } = usePikachuGame();

    const isPlaying = status === "PLAYING";
    const isPaused = status === "PAUSED";

    // Auto advance after level completed (1.5s delay to show overlay)
    useEffect(() => {
        if (status === "LEVEL_COMPLETED") {
            const t = setTimeout(() => nextLevel(), 1800);
            return () => clearTimeout(t);
        }
    }, [status, nextLevel]);

    return (
        <div className="flex flex-col h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-950 text-white font-sans overflow-hidden">

            {/* ─── Header ─────────────────────────────────────────────── */}
            <header className="flex items-center justify-between px-4 py-2 bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-xl">
                {/* Controls */}
                <div className="flex items-center gap-2 flex-wrap">
                    <button
                        onClick={startGame}
                        className="px-4 py-1.5 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 shadow-lg shadow-emerald-500/30 transition-all active:scale-95"
                    >
                        ▶ Start
                    </button>
                    <button
                        onClick={pauseGame}
                        disabled={status !== "PLAYING" && status !== "PAUSED"}
                        className="px-4 py-1.5 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-lg shadow-amber-500/30 transition-all active:scale-95 disabled:opacity-40"
                    >
                        {isPaused ? "⏵ Resume" : "⏸ Pause"}
                    </button>
                    <button
                        onClick={startGame}
                        className="px-4 py-1.5 rounded-xl text-sm font-bold bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 shadow-lg shadow-blue-500/30 transition-all active:scale-95"
                    >
                        ↺ New Game
                    </button>
                    <HintButton onClick={useHint} hintsLeft={hintsLeft} disabled={hintsLeft === 0 || !isPlaying} />
                    <ShuffleButton onClick={manualShuffle} shufflesLeft={shufflesLeft} disabled={shufflesLeft === 0 || !isPlaying} />
                    <button
                        onClick={() => setSoundEnabled((prev) => !prev)}
                        className={`px-4 py-1.5 rounded-xl text-sm font-bold transition-all active:scale-95 shadow-lg ${soundEnabled
                            ? "bg-gradient-to-r from-green-500 to-emerald-500 shadow-green-500/30"
                            : "bg-gradient-to-r from-gray-600 to-gray-700 shadow-gray-500/20 opacity-70"
                            }`}
                    >
                        {soundEnabled ? "🔊 Sound On" : "🔇 Sound Off"}
                    </button>
                </div>

                {/* Level + Score */}
                <div className="flex items-center gap-4 text-sm font-bold">
                    <span className="px-3 py-1 rounded-full bg-violet-500/30 border border-violet-400/40 text-violet-200">
                        Level {level}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-pink-500/30 border border-pink-400/40 text-pink-200">
                        ⭐ {score}
                    </span>

                </div>
            </header>

            {/* ─── Main: Board + Timer ────────────────────────────────── */}
            <main className="flex flex-1 overflow-hidden relative">
                {/* Game board */}
                <section className="flex-1 flex items-center justify-center p-3 overflow-auto">
                    {status === "START" ? (
                        <div className="flex flex-col items-center gap-6 text-center">
                            <div className="text-6xl">🎮</div>
                            <h1 className="text-4xl font-black bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Pikachu Match
                            </h1>
                            <p className="text-white/60 max-w-xs">Nối cặp con vật giống nhau với tối đa 2 góc rẽ!</p>
                            <button
                                onClick={startGame}
                                className="mt-2 px-8 py-3 rounded-2xl font-black text-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 shadow-xl shadow-emerald-500/40 transition-all active:scale-95 animate-bounce"
                            >
                                ▶ Bắt đầu chơi
                            </button>
                        </div>
                    ) : (
                        <GameBoard
                            board={board}
                            onTileClick={handleTileClick}
                            connectingPath={connectingPath}
                            hintTiles={hintTiles}
                        />
                    )}
                </section>

                {/* Right timer bar */}
                <aside className="w-16 sm:w-20 bg-black/20 backdrop-blur-md border-l border-white/10 flex items-center justify-center py-3">
                    <TimerBar timeLeft={timeLeft} totalTime={totalLevelTime} />
                </aside>

                {/* ─── Toast notification ─── */}
                {toastMessage && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/20 text-white text-sm font-bold shadow-xl animate-bounce z-50">
                        {toastMessage}
                    </div>
                )}

                {/* ─── Pause overlay ─── */}
                {isPaused && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-40">
                        <div className="text-6xl">⏸</div>
                        <p className="text-2xl font-black text-white">Đang tạm dừng</p>
                        <button
                            onClick={pauseGame}
                            className="px-6 py-2 rounded-xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 transition active:scale-95"
                        >
                            ⏵ Tiếp tục
                        </button>
                    </div>
                )}

                {/* ─── Level Completed overlay ─── */}
                {status === "LEVEL_COMPLETED" && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-40">
                        <div className="text-7xl animate-bounce">🎉</div>
                        <p className="text-3xl font-black bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">
                            Level {level} hoàn thành!
                        </p>
                        <p className="text-white/70 text-sm">Chuyển sang level tiếp theo…</p>
                        <div className="mt-2 w-48 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-[level-bar_1.8s_linear_forwards]" />
                        </div>
                    </div>
                )}

                {/* ─── Game Over overlay ─── */}
                {status === "GAME_OVER" && (
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-40">
                        <div className="text-7xl">💀</div>
                        <p className="text-3xl font-black text-rose-400">
                            {timeLeft <= 0 ? "Hết giờ!" : "Hết nước đi!"}
                        </p>
                        <p className="text-white/60">Điểm: <span className="text-white font-bold">{score}</span></p>
                        <button
                            onClick={startGame}
                            className="px-6 py-2 rounded-xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 hover:brightness-110 transition active:scale-95"
                        >
                            ↺ Chơi lại
                        </button>
                    </div>
                )}

                {/* ─── Victory overlay ─── */}
                {status === "VICTORY" && (
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-40">
                        <div className="text-7xl animate-spin">🏆</div>
                        <p className="text-4xl font-black bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">
                            Bạn thắng!
                        </p>
                        <p className="text-white/60">Điểm cao nhất: <span className="text-yellow-300 font-bold">{highScore}</span></p>
                        <button
                            onClick={startGame}
                            className="px-6 py-2 rounded-xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 hover:brightness-110 transition active:scale-95"
                        >
                            ▶ Chơi lại từ đầu
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};
