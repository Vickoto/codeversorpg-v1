
import { Alma, almasDisponibles } from "./souls";

export interface Personaje {
  nombre: string;
  nivelBase: number;
  expBase: number;
  puntosAtributo: number;
  almaActiva: Alma | null;
  almasPoseidas: Record<string, Alma>;
}

export function crearPersonajeBase(nombre: string): Personaje {
  return {
    nombre,
    nivelBase: 1,
    expBase: 0,
    puntosAtributo: 0,
    almaActiva: null,
    almasPoseidas: {},
  };
}

// Cambiar el alma activa del personaje
export function cambiarAlma(personaje: Personaje, almaId: string): Personaje {
  const nuevaAlma = personaje.almasPoseidas[almaId] || almasDisponibles.find(a => a.id === almaId);
  if (!nuevaAlma) throw new Error("El alma seleccionada no existe.");

  return {
    ...personaje,
    almaActiva: { ...nuevaAlma },
  };
}
