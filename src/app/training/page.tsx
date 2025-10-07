"use client";

import DiagnosticPanel from "@/components/HUD/DiagnosticPanel"; // ✅ Import por defecto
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
    <main className="flex min-h-screen items-center justify-center bg-black">
      <DiagnosticPanel snapshot={snapshot} cycle={cycle} />
    </main>
  );
}
