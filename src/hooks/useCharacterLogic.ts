/**
 * @fileOverview Papiro de Lógica del Personaje (Simulación).
 * Este hook encapsula toda la lógica de estado del personaje para el Maniquí.
 * v3.5.3: Se añade protección contra lecturas nulas y se asegura el aislamiento de datos.
 */

import { useState, useEffect, useCallback } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { recalculateStats } from "@/lib/stats";
import type { Personaje, RecalculatedStats } from "@/lib/types";

export function useCharacterLogic(personajeInicial: Personaje | null) {
  const [personaje, setPersonaje] = useState<Personaje | null>(() => personajeInicial ? deepCopy(personajeInicial) : null);

  const actualizarStats = useCallback(() => {
    if (!personaje) return null;

    // 🔒 Cálculo aislado
    const base = deepCopy(personaje);
    const recalculated = recalculateStats(base);

    // 🔧 Construcción segura del estado final
    const final: Personaje = {
      ...base,
      statsDerivadas: recalculated.stats || {},
      nombre: base.clase,
    };

    // 🩹 Protección contra estados incompletos
    final.statsDerivadas = final.statsDerivadas || { hpActual: 0, hpMax: 0, manaActual: 0, manaMax: 0, energiaActual: 0, energiaMax: 0 } as any;

    if (
      final.statsDerivadas?.hpActual !== undefined &&
      final.statsDerivadas?.hpMax !== undefined
    ) {
      if (final.statsDerivadas.hpActual > final.statsDerivadas.hpMax) {
        final.statsDerivadas.hpActual = final.statsDerivadas.hpMax;
      }
    }

    setPersonaje(final);
    return final;
  }, [personaje]);

  useEffect(() => {
    if (personaje) {
        actualizarStats();
    }
  }, [personaje?.clase, actualizarStats]); // 🔄 recalcula al cambiar de clase o entidad

  return { personaje, actualizarStats, setPersonaje };
}
