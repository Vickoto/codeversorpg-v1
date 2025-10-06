"use client";

import { TrainingHUD } from "@/components/HUD/TrainingHUD";
import { useTrainingLoop } from "@/hooks/useTrainingLoop"; 

export default function TrainingPage() {
  // Se invoca el motor del Crisol para que comience a latir en segundo plano.
  useTrainingLoop();

  return (
    <div className="w-full h-full flex items-center justify-center">
        <TrainingHUD />
    </div>
  );
}
