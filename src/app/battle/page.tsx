'use client';

import { RpgDashboard } from '@/components/rpg-dashboard';

export default function BattlePage() {
  // Esta página ahora renderiza el RpgDashboard en modo batalla de entrenamiento
  // La lógica para leer desde sessionStorage y manejar la batalla está en RpgDashboard.
  return <RpgDashboard view="battle" />;
}
