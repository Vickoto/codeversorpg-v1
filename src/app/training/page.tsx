"use client";

import { useEffect, useState } from "react";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";
import mockSoul from "@/lib/data/test/mock_soul.json";
import TrainingHUD from "@/components/HUD/TrainingHUD";

export default function TrainingDashboard() {
  const [snapshot, setSnapshot] = useState<any | null>(null);
  const { running, setRunning, tick, step, reset } = useTrainingLoop({
    entity: mockSoul,
    tickMs: 800,
    onSnapshot: (snap) => setSnapshot(snap),
  });

  return (
    <div className="min-h-screen p-4 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-950 to-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-end gap-2 mb-4">
          <button
            className={`px-3 py-1 rounded-xl ${running ? "bg-red-600" : "bg-green-600"}`}
            onClick={() => setRunning(!running)}
          >
            {running ? "Pausar" : "Iniciar"}
          </button>
          <button className="px-3 py-1 bg-blue-600 rounded-xl" onClick={step} disabled={running}>
            Step
          </button>
          <button className="px-3 py-1 bg-gray-600 rounded-xl" onClick={() => reset()}>
            Reset
          </button>
        </div>

        <TrainingHUD snapshot={snapshot} tick={tick} onTick={function (): void {
              throw new Error("Function not implemented.");
          } } />

        <div className="mt-4 text-xs text-zinc-400 text-right">
          Ciclo: <span className="font-mono">{tick}</span>
        </div>
      </div>
    </div>
  );
}
