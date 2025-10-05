
/**
 * @fileOverview Papiro de Lógica del Personaje (Simulación).
 * Este hook encapsula toda la lógica de estado del personaje para el Maniquí.
 * v3.5.4: Se implementa la inicialización dinámica y la reactividad a la carga de datos.
 */

import { useState, useEffect, useCallback } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { recalculateStats } from "@/lib/stats";
import type { Personaje } from "@/lib/types";

export function useCharacterLogic(personajeInicial: Personaje | null) {
  const [personaje, setPersonaje] = useState<Personaje | null>(() =>
    personajeInicial ? deepCopy(personajeInicial) : null
  );

  const actualizarStats = useCallback(() => {
    if (!personaje) return null;

    const base = deepCopy(personaje);
    const { stats: recalculated, totalAttributes, breakdown } = recalculateStats(base);

    const final: Personaje = {
      ...base,
      statsDerivadas: recalculated || {},
    };

    // 🩹 Protección contra estados incompletos
    final.statsDerivadas = final.statsDerivadas || { hpActual: 0, hpMax: 0 } as any;

    if (
      final.statsDerivadas?.hpActual !== undefined &&
      final.statsDerivadas?.hpMax !== undefined
    ) {
      if (final.statsDerivadas.hpActual > final.statsDerivadas.hpMax) {
        final.statsDerivadas.hpActual = final.statsDerivadas.hpMax;
      }
    }

    setPersonaje(final);
    return { stats: final.statsDerivadas, totalAttributes, breakdown };
  }, [personaje]);

  // 🔁 Reaccionar si el personaje inicial cambia (cuando Firestore termina de cargar)
  useEffect(() => {
    if (personajeInicial) {
      setPersonaje(deepCopy(personajeInicial));
    }
  }, [personajeInicial]);

  useEffect(() => {
    if (personaje?.clase) {
        actualizarStats();
    }
  }, [personaje?.clase, personaje?.equipo, personaje?.atributos, personaje?.nivel, personaje?.job.nivelJob]);

  const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje) => {
    setPersonaje(prev => {
        if (!prev) return null;
        return updater(prev);
    })
  }, []);

  return { personaje, setPersonaje: updatePersonajeState, ...recalculateStats(personaje) };
}
