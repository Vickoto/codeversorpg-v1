"use client";

import { TrainingHUD } from "@/components/HUD/TrainingHUD";
import { useTrainingLoop } from "@/hooks/useTrainingLoop"; 
import { mock_soul } from "@/lib/data/test/mock_soul";

export default function TrainingPage() {
  // Se invoca el motor del Crisol con un alma inicial para que comience a latir.
  useTrainingLoop(mock_soul);

  return (
    <div className="w-full h-full flex items-center justify-center">
        <TrainingHUD />
    </div>
  );
}
