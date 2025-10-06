"use client";

import { useEffect, useState } from "react";
import { baseSnapshot } from "@/lib/data/test/baseSnapshot";
import { deepClone } from "@/lib/utils/deepCopy";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(null);
  const [ciclo, setCiclo] = useState(0);

  useEffect(() => {
    if (!snapshot) {
      // ⚙️ Inicializa con clon profundo del snapshot base
      setSnapshot(deepClone(baseSnapshot));
      return;
    }

    const intervalo = setInterval(() => {
      setCiclo((prev) => prev + 1);

      // 🧠 Clon local del snapshot actual
      const actualizado = deepClone(snapshot);

      // 🛡️ BLINDAJE TOTAL: asegurar que las ramas críticas existan siempre
      if (!actualizado.stats) {
        actualizado.stats = baseSnapshot?.stats
          ? deepClone(baseSnapshot.stats)
          : { hp: 50, maxHp: 100, mp: 30, maxMp: 100 };
      }

      if (typeof actualizado.energia !== "number")
        actualizado.energia = baseSnapshot?.energia ?? 50;
      if (typeof actualizado.maxEnergia !== "number")
        actualizado.maxEnergia = baseSnapshot?.maxEnergia ?? 100;

      if (!actualizado.vida) {
        actualizado.vida = baseSnapshot?.vida
          ? deepClone(baseSnapshot.vida)
          : { nivel: 1, exp: 0, maxExp: 100 };
      }

      if (!actualizado.alma) {
        actualizado.alma = baseSnapshot?.alma
          ? deepClone(baseSnapshot.alma)
          : { nivel: 1, exp: 0, maxExp: 100 };
      }

      // 🩹 Regeneración progresiva de HP y MP
      if (actualizado.stats.hp < actualizado.stats.maxHp)
        actualizado.stats.hp += 0.5;
      if (actualizado.stats.mp < actualizado.stats.maxMp)
        actualizado.stats.mp += 0.3;

      // ⚡ Energía: sube lentamente hasta su máximo
      if (actualizado.energia < actualizado.maxEnergia)
        actualizado.energia += 0.4;

      // 💚 Experiencia de Vida: sube lentamente
      actualizado.vida.exp += 0.6;
      if (actualizado.vida.exp >= actualizado.vida.maxExp) {
        actualizado.vida.nivel += 1;
        actualizado.vida.exp = 0;
        actualizado.vida.maxExp *= 1.2;
      }

      // 💜 Experiencia de Alma: sube lentamente
      actualizado.alma.exp += 0.4;
      if (actualizado.alma.exp >= actualizado.alma.maxExp) {
        actualizado.alma.nivel += 1;
        actualizado.alma.exp = 0;
        actualizado.alma.maxExp *= 1.25;
      }

      // 🔄 Actualizar estado final
      setSnapshot(actualizado);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [snapshot]);

  return { snapshot, ciclo };
}
