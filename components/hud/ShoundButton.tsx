import React from "react";

interface SoundButtonProps {
    onClick: () => void;
    enabled: boolean;
}

export const SoundButton: React.FC<SoundButtonProps> = ({
    onClick,
    enabled,
}) => {
    return (
        <button
            onClick={onClick}
            className="flex items-center justify-center gap-2 px-4 py-1.5 rounded-xl text-sm font-bold bg-gradient-to-r from-slate-500 to-gray-600 hover:brightness-110 shadow-lg shadow-slate-500/20 transition-all active:scale-95"
        >
            <span>{enabled ? "🔊" : "🔇"}</span>
            <span>{enabled ? "Sound" : "Mute"}</span>
        </button>
    );
};