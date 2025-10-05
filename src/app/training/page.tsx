
"use client";

import { useEffect, useState } from "react";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";
import TrainingHUD from "@/components/HUD/TrainingHUD";
import { Loader2 } from "lucide-react";

/**
 * 🧠 TrainingDashboard v4.1.0
 * Portal del Crisol de Pruebas
 * - Conecta el bucle de simulación (useTrainingLoop)
 * - Carga el alma del Maniquí (snapshot)
 * - Refleja sus estadísticas a través del HUD
 */

export default function TrainingDashboard() {
  const { snapshot, tick } = useTrainingLoop(); // Bucle del Crisol
  const [loading, setLoading] = useState(true);
  const [currentTick, setCurrentTick] = useState(0);


  useEffect(() => {
    if (snapshot) setLoading(false);
  }, [snapshot]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      tick();
      setCurrentTick(t => t + 1);
    }, 800);
    return () => clearInterval(interval);
  }, [tick]);


  if (loading || !snapshot) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-zinc-300 transition-all duration-500">
        <h1 className="text-xl font-semibold mb-4 animate-pulse flex items-center gap-2">
          <Loader2 className="animate-spin" />
          Cargando alma del Maniquí...
        </h1>
        <p className="text-zinc-500 text-sm">
          La Forja sincroniza el flujo del Crisol.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-zinc-950 text-white overflow-hidden">
      <div className="p-4 text-right text-xs text-zinc-400">Ciclo: {currentTick}</div>
      <TrainingHUD snapshot={snapshot} />
    </div>
  );
}
