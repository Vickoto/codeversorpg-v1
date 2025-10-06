
"use client";

import DiagnosticPanel from "@/components/HUD/DiagnosticPanel";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";
import ControlPanel from "@/components/HUD/ControlPanel";

// 🌐 Página principal del Crisol de Pruebas
export default function TrainingPage() {
  const { snapshot, cycle } = useTrainingLoop();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-neutral-900 text-white">
      <ControlPanel />
      <DiagnosticPanel snapshot={snapshot} cycle={cycle} />
    </main>
  );
}

