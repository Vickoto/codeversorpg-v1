
'use client';
import { useState } from "react";

export default function NoviceHUD({ stats }: { stats: { hp: number; mana: number; level: number; exp: number; } }) {
  return (
    <div className="fixed bottom-6 left-6 z-40 bg-neutral-800/80 text-white rounded-2xl p-4 w-64 shadow-lg backdrop-blur-md border border-neutral-700">
      <h2 className="text-lg font-bold mb-2">Novato</h2>
      <div className="space-y-1 text-sm">
        <p>❤️ Vida: {stats.hp}</p>
        <p>🔵 Mana: {stats.mana}</p>
        <p>⚔️ Nivel: {stats.level}</p>
        <p>⭐ Experiencia: {stats.exp}</p>
      </div>
    </div>
  );
}
