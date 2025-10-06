"use client";

import TrainingHUD from "@/components/HUD/TrainingHUD";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";

export default function TrainingDashboard() {
  const { snapshot, tick } = useTrainingLoop();

  return (
    <div className="w-full h-full flex items-center justify-center">
      {snapshot ? (
        <TrainingHUD snapshot={snapshot} tick={tick} onUpdate={() => {}} />
      ) : (
        <div className="text-center text-white">
          <p>Cargando...</p>
          <p>Ciclo: {tick}</p>
        </div>
      )}
    </div>
  );
}
