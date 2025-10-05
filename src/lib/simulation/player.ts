
import { Alma, almasDisponibles } from "./souls";
import type { AttrKey } from "../types";

export interface Personaje {
  nombre: string;
  nivelBase: number;
  expBase: number;
  puntosAtributo: number;
  atributos: Record<AttrKey, number>;
  crecimientoBase: Record<AttrKey, number>;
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
    atributos: {
      fuerza: 10,
      agilidad: 10,
      destreza: 10,
      inteligencia: 10,
      vitalidad: 10,
      constitucion: 10,
      suerte: 10,
    },
    crecimientoBase: {
      fuerza: 1,
      agilidad: 1,
      destreza: 1,
      inteligencia: 1,
      vitalidad: 1,
      constitucion: 1,
      suerte: 1,
    },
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
