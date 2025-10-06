"use client";

import { TrainingHUD } from "@/components/HUD/TrainingHUD";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";

export default function TrainingPage() {
  const { snapshot, ciclo } = useTrainingLoop();

  return (
    <div className="w-full h-full flex items-center justify-center">
      {snapshot ? (
        <TrainingHUD externalSnapshot={snapshot} />
      ) : (
        <div className="text-center text-white">
          <p>Cargando...</p>
          <p>Ciclo: {ciclo}</p>
        </div>
      )}
    </div>
  );
}
