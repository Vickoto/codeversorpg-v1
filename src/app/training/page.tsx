
"use client";

import { useEffect, useState } from "react";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";
import TrainingHUD from "@/components/HUD/TrainingHUD";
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
      // Ajustamos la validación para ser más precisa con la estructura actual
      const hasStats = snapshot.attributes && snapshot.combatStats?.total;
      setValidSnapshot(Boolean(hasStats));
      setLoading(false);
    }
  }, [snapshot]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-zinc-300 transition-all duration-500">
        <h1 className="text-xl font-semibold mb-4 animate-pulse flex items-center gap-2">
          <Loader2 className="animate-spin" /> Cargando alma del Maniquí...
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
        <p className="text-sm text-zinc-500">
          El alma del Maniquí no fue correctamente forjada.  
          Revisa el motor `recalculateStats()` y la estructura del `mockSoul`.
        </p>
         <pre className="mt-4 text-xs bg-black p-2 rounded-md max-w-lg overflow-auto">
            {JSON.stringify(snapshot, null, 2)}
        </pre>
      </div>
    );
  }

  // ✅ Render seguro del HUD
  return (
    <div className="min-h-screen p-4 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-950 to-zinc-900">
      <div className="max-w-6xl mx-auto">
        <TrainingHUD snapshot={snapshot} onTick={tick} tick={tick} />
      </div>
    </div>
  );
}
