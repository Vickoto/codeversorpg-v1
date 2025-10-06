
// src/hooks/useTrainingLoop.ts
import { useEffect, useRef, useState } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul";
import { init, getSnapshot, updateSnapshot } from "@/lib/simulation-core";
import { recalculateStats } from "@/lib/training/recalculateStats";
import { SimulationSnapshot } from "@/lib/simulation-types";

// 🩺 Hook del Pulso Vital del Crisol
export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<SimulationSnapshot>(deepCopy(mock_soul));
  const loopRef = useRef<NodeJS.Timeout | null>(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    // 🧬 Inicializa el Núcleo del Crisol con el Alma base
    init(snapshot);

    // 💓 Pulso Vital — actualiza cada 500 ms
    loopRef.current = setInterval(() => {
      const current = getSnapshot();

      if (!current) return;

      // ⚙️ Recalcula estadísticas
      const updated = recalculateStats(current, cycle + 1);

      // 🔄 Sincroniza núcleo y HUD
      updateSnapshot(updated);
      setSnapshot(deepCopy(updated));
      setCycle((prev) => prev + 1);
    }, 500);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []); // El array de dependencias vacío es crucial aquí

  return { snapshot, cycle };
}
