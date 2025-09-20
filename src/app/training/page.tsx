
'use client';

import { WorldMap } from '@/app/page';

export default function TrainingPage() {
  // El modo de entrenamiento ahora comienza en el mapa del mundo en modo simulación.
  return <WorldMap isTrainingMode={true} />;
}
