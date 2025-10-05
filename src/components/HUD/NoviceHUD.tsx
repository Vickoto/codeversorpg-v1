'use client';
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function NoviceHUD({ stats }: { stats: { hp: number; mana: number; level: number; exp: number; } }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-40 w-64 bg-neutral-800/80 text-white rounded-2xl shadow-lg border border-neutral-700 backdrop-blur-md">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-4 py-2 font-bold text-lg hover:bg-neutral-700/50 rounded-t-2xl transition-all"
      >
        <span>Novato</span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {open && (
        <div className="px-4 pb-3 space-y-1 text-sm">
          <p>❤️ Vida: {stats.hp}</p>
          <p>🔵 Mana: {stats.mana}</p>
          <p>⚔️ Nivel: {stats.level}</p>
          <p>⭐ Experiencia: {stats.exp}</p>
        </div>
      )}
    </div>
  );
}
