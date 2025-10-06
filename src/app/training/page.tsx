"use client";

import DiagnosticPanel from "@/components/HUD/DiagnosticPanel";
import ControlPanel from "@/components/HUD/ControlPanel";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";

export default function TrainingPage() {
  const { snapshot, cycle } = useTrainingLoop();

  if (!snapshot) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Cargando simulación...
      </div>
    );
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-neutral-900 text-white gap-4">
      <h1 className="text-2xl mb-4">🧪 Crisol de Pruebas</h1>
      <DiagnosticPanel snapshot={snapshot} cycle={cycle} />
      <ControlPanel />
    </main>
  );
}
