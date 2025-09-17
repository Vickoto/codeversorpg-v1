/**
 * @fileOverview Registro de todas las medallas de jefe de zona.
 * Estas medallas actúan como llaves para la progresión en el mapa.
 */

export interface Medalla {
  id: string;
  nombre: string;
  descripcion: string;
  zonaDesbloqueada: string; // ID de la zona que desbloquea
}

export const MEDALLAS: Record<string, Medalla> = {
  JEFE_BOSQUE_INICIAL: {
    id: 'JEFE_BOSQUE_INICIAL',
    nombre: 'Medalla del Guardián del Bosque',
    descripcion: 'Derrotaste al Rey Slime y pacificaste el Bosque Inicial.',
    zonaDesbloqueada: 'CIUDAD_SINTAXIS',
  },
  JEFE_CUEVA_CRISTAL: {
    id: 'JEFE_CUEVA_CRISTAL',
    nombre: 'Medalla del Golem de Cristal',
    descripcion: 'Derrotaste al Golem Arcano en las Cuevas de Cristal.',
    zonaDesbloqueada: 'MONTANAS_DEL_ECO',
  },
};
