
'use client';

// Este archivo ha sido purgado. La nueva ruta para la simulación de batalla
// es ahora /training/battle, la cual renderiza el componente TrainingDashboard en modo 'arena'.
// Esto centraliza la lógica de simulación y prepara el terreno para el nuevo sistema de combate.

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DeprecatedBattlePage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/training/battle');
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p>Redirigiendo a la nueva arena de simulación...</p>
    </div>
  );
}
