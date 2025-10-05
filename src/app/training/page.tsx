"use client";

import { useEffect, useState } from "react";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";
import TrainingHUD from "@/components/TrainingHUD";
import { Loader2 } from "lucide-react";

/**
 * ⚙️ TrainingDashboard v4.2.3 — “El Crisol Despierta”
 * Protege el renderizado del HUD y sincroniza el alma del Maniquí.
 * Evita bloqueos por snapshots incompletos o estructuras corruptas.
 */

export default function TrainingDashboard() {
  const { snapshot, tick } = useTrainingLoop();
  const [loading, setLoading] = useState(true);
  const [validSnapshot, setValidSnapshot] = useState(false);

  useEffect(() => {
    // 🧩 Verificación de snapshot seguro
    if (snapshot && typeof snapshot === "object") {
      const hasStats = snapshot.statsDerivadas && snapshot.attributes;
      setValidSnapshot(Boolean(hasStats));
      setLoading(false);
    } else if (snapshot === null) {
      // Si el snapshot es explícitamente null después de la carga inicial,
      // consideramos que es un estado de carga.
      setLoading(true);
    }
  }, [snapshot]);

  if (loading) {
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

  if (!validSnapshot) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-red-400">
        <h1 className="text-xl font-bold mb-2">⚠️ Error de Integración</h1>
        <p className="text-sm text-zinc-500 text-center max-w-md">
          El alma del Maniquí no fue correctamente forjada o no tiene la estructura esperada. Revisa el motor `recalculateStats()` y la estructura del `mockSoul` o el personaje inicial.
        </p>
      </div>
    );
  }

  // ✅ Render seguro del HUD
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-zinc-950 text-white overflow-hidden">
      <TrainingHUD snapshot={snapshot} />
    </div>
  );
}
