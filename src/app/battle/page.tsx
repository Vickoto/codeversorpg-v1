
'use client';

import { RpgDashboard } from '@/components/rpg-dashboard';

export default function BattlePage() {
  // Esta página ahora renderiza el RpgDashboard en modo batalla de entrenamiento
  // La lógica para crear y manejar la batalla contra el Maniquí está dentro de RpgDashboard.
  return <RpgDashboard view="battle" />;
}
