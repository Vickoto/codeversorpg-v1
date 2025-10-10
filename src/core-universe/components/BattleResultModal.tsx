/**
 * @fileOverview Heraldo de la Victoria/Derrota.
 * Anuncia el final del combate.
 */
"use client";
import React from "react";

interface BattleResultModalProps {
  state: "running" | "victory" | "defeat";
  onRetry: () => void;
  onExit: () => void;
}

export default function BattleResultModal({ state, onRetry, onExit }: BattleResultModalProps) {
  if (state === "running") return null;

  const isVictory = state === "victory";
  return (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center z-50 text-white">
      <div className="text-4xl mb-4">{isVictory ? "🏆 ¡Victoria!" : "💀 Derrota..."}</div>
      <div className="flex gap-4">
        <button onClick={onRetry} className="bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-lg">Reintentar</button>
        <button onClick={onExit} className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg">Salir</button>
      </div>
    </div>
  );
}
