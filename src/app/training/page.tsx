"use client";
import DiagnosticPanel from "@/components/HUD/DiagnosticPanel";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";

export default function TrainingPage() {
  useTrainingLoop();

  return (
    <div className="relative min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <h1 className="text-2xl font-bold">Crisol de Pruebas — Simulación Activa</h1>
      <DiagnosticPanel />
    </div>
  );
}
