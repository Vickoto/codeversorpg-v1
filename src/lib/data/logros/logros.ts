/**
 * @fileOverview Registro de todos los logros normales del Codeverso.
 */

export interface Logro {
  id: string;
  nombre: string;
  descripcion: string;
}

export const LOGROS: Record<string, Logro> = {
  PRIMERA_VICTORIA: {
    id: 'PRIMERA_VICTORIA',
    nombre: 'Bautismo de Batalla',
    descripcion: 'Has ganado tu primer combate en la Arena.',
  },
  DECIMO_NIVEL: {
    id: 'DECIMO_NIVEL',
    nombre: 'Aspirante a Héroe',
    descripcion: 'Alcanza el nivel 10.',
  },
  EQUIPO_NOVATO_FORJADO: {
    id: 'EQUIPO_NOVATO_FORJADO',
    nombre: 'Vestido para la Aventura',
    descripcion: 'Has forjado tu primer conjunto de equipo de novato.',
  },
  PRIMER_CRITICO: {
    id: 'PRIMER_CRITICO',
    nombre: 'Golpe de Suerte',
    descripcion: 'Has asestado tu primer golpe crítico.',
  },
};
