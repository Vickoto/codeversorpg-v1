
"use client";
import { useState } from "react";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";
import mockSoul from "@/lib/data/test/mock_soul.json";
import { MANNEQUIN_BLUEPRINT } from "@/lib/data/test/personajes/mannequin";

import AttributesPanel from "@/components/attributes-panel";
import CombatStatsPanel from "@/components/combat-stats-panel";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

const CharacterStatsPanel = ({ data }: { data: any }) => (
    <Card className="bg-zinc-800/50">
        <CardHeader><CardTitle>Metadata</CardTitle></CardHeader>
        <CardContent>
            <p>Version: {data.version}</p>
            <p>Origin: {data.origin}</p>
        </CardContent>
    </Card>
)

export default function TrainingDashboard() {
  const [snapshot, setSnapshot] = useState(MANNEQUIN_BLUEPRINT);

  const { running, setRunning, tick, step, reset } = useTrainingLoop({
    entity: MANNEQUIN_BLUEPRINT,
    tickMs: 800,
    onSnapshot: (snap) => setSnapshot(snap),
  });

  return (
    <div className="flex flex-col gap-4 p-4 w-full">
      <header className="flex items-center justify-between bg-zinc-900 text-zinc-200 p-2 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold">
          🧪 Crisol de Pruebas — Training Loop v1.0.0
        </h2>
        <div className="flex gap-2">
          <button
            className={`px-3 py-1 rounded-xl ${
              running ? "bg-red-600" : "bg-green-600"
            }`}
            onClick={() => setRunning(!running)}
          >
            {running ? "Pausar" : "Iniciar"}
          </button>
          <button
            className="px-3 py-1 bg-blue-600 rounded-xl"
            onClick={step}
            disabled={running}
          >
            Step
          </button>
          <button
            className="px-3 py-1 bg-gray-600 rounded-xl"
            onClick={() => reset()}
          >
            Reset
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <AttributesPanel breakdown={snapshot.breakdown || { base: snapshot.atributos }} />
        <CombatStatsPanel derived={snapshot.statsDerivadas} />
        <CharacterStatsPanel data={{ version: '1.0.0', origin: 'Crisol' }} />
      </section>

      <footer className="text-sm text-zinc-400 text-center mt-2">
        Ciclo actual: {tick}
      </footer>
    </div>
  );
}
