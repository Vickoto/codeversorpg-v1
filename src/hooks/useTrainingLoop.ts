
import { useEffect, useRef, useState } from "react";
import { simulationCore } from "@/lib/simulation-core";
import { deepCopy } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul";
import type { SimulationSnapshot } from "@/lib/simulation-types";

// 🧠 Hook principal de simulación del Crisol
export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<SimulationSnapshot>(() => deepCopy(mock_soul));
  const [cycle, setCycle] = useState(0);
  const loopRef = useRef<NodeJS.Timeout | null>(null);

  // 🧩 Inicializa el núcleo de simulación
  useEffect(() => {
    simulationCore.init(snapshot);
  }, []); // El array vacío asegura que esto solo se ejecute una vez al montar

  // 🔁 Ciclo de simulación
  useEffect(() => {
    loopRef.current = setInterval(() => {
      const current = simulationCore.getSnapshot();
      if (!current) return;

      // Clona el snapshot actual para la mutación
      const updated = deepCopy(current);

      // Simula fluctuaciones mínimas (vida, alma, energía)
      if (updated.vida) {
        updated.vida.hp = Math.max(0, Math.min(updated.vida.maxHP, updated.vida.hp + (Math.random() - 0.5) * 4));
      }
      if (updated.alma) {
        updated.alma.mp = Math.max(0, Math.min(updated.alma.maxMP, updated.alma.mp + (Math.random() - 0.5) * 4));
      }
      if (updated.energia) {
        updated.energia.valor = Math.max(0, Math.min(updated.energia.maxValor, updated.energia.valor + (Math.random() - 0.5) * 4));
      }
      
      // Actualiza núcleo y estado local
      simulationCore.updateSnapshot(updated);
      setSnapshot(deepCopy(updated));
      setCycle((prev) => prev + 1);
    }, 1000);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []); // Dependencia vacía para que el loop principal se inicie solo una vez

  // ✅ Devuelve siempre un objeto coherente (nunca null)
  return { snapshot, cycle };
}
