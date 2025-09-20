/**
 * @fileOverview Registro de todos los logros normales del Codeverso.
 */

export interface Logro {
  id: string;
  nombre: string;
  descripcion: string;
}

export const LOGROS: Record<string, Logro> = {
  // --- Logros Iniciales ---
  PRIMERA_VICTORIA: {
    id: 'PRIMERA_VICTORIA',
    nombre: 'Bautismo de Batalla',
    descripcion: 'Has ganado tu primer combate en la Arena.',
  },
  PRIMER_PUNTO_ASIGNADO: {
    id: 'PRIMER_PUNTO_ASIGNADO',
    nombre: 'Forjando el Destino',
    descripcion: 'Has asignado tu primer punto de atributo.',
  },
  PRIMER_EQUIPO: {
    id: 'PRIMER_EQUIPO',
    nombre: 'Primeros Pasos del Héroe',
    descripcion: 'Has equipado tu primer objeto.',
  },
  EQUIPO_NOVATO_FORJADO: {
    id: 'EQUIPO_NOVATO_FORJADO',
    nombre: 'Vestido para la Aventura',
    descripcion: 'Has forjado tu primer conjunto de equipo de novato.',
  },
  PAQUETE_NOVATO_RECLAMADO: {
    id: 'PAQUETE_NOVATO_RECLAMADO',
    nombre: 'Kit de Supervivencia',
    descripcion: 'Has reclamado tu paquete de supervivencia para novatos.',
  },

  // --- Logros de Progresión ---
  DECIMO_NIVEL: {
    id: 'DECIMO_NIVEL',
    nombre: 'Aspirante a Héroe',
    descripcion: 'Alcanza el nivel 10.',
  },
  CHAPTER_1_UNLOCKED: {
    id: 'CHAPTER_1_UNLOCKED',
    nombre: 'La Puerta de Sintaxis',
    descripcion: 'Has abierto el camino hacia la Ciudad de Sintaxis.',
  },
  CRAFTED_CHAPTER_1_KEY: {
    id: 'CRAFTED_CHAPTER_1_KEY',
    nombre: 'Maestro de las Llaves',
    descripcion: 'Has forjado la Llave del Capítulo 1, uniendo los ecos de tus victorias.',
  },

  // --- Logros de Clase ---
  WARRIOR_CLASS_UNLOCKED: {
    id: 'WARRIOR_CLASS_UNLOCKED',
    nombre: 'Senda del Acero',
    descripcion: 'Has abrazado la clase Guerrero.',
  },
  MAGE_CLASS_UNLOCKED: {
    id: 'MAGE_CLASS_UNLOCKED',
    nombre: 'Senda de lo Arcano',
    descripcion: 'Has abrazado la clase Mago.',
  },
  PRIEST_CLASS_UNLOCKED: {
    id: 'PRIEST_CLASS_UNLOCKED',
    nombre: 'Senda de la Llama Pura',
    descripcion: 'Has abrazado la clase Sacerdote.',
  },
  RANGER_CLASS_UNLOCKED: {
    id: 'RANGER_CLASS_UNLOCKED',
    nombre: 'Senda del Cazador',
    descripcion: 'Has abrazado la clase Guardabosques.',
  },
  ASSASSIN_CLASS_UNLOCKED: {
    id: 'ASSASSIN_CLASS_UNLOCKED',
    nombre: 'Senda de las Sombras',
    descripcion: 'Has abrazado la clase Asesino.',
  },

  // --- Logros de Combate ---
  PRIMER_CRITICO: {
    id: 'PRIMER_CRITICO',
    nombre: 'Golpe de Suerte',
    descripcion: 'Has asestado tu primer golpe crítico.',
  },
  FIRST_ULTIMATE_USED: {
    id: 'FIRST_ULTIMATE_USED',
    nombre: 'Poder Desatado',
    descripcion: 'Has utilizado una habilidad Ultimate por primera vez.',
  },

  // --- Logros de Jefes (Prólogo) ---
  DEFEAT_SYNTAX_SLIME_KING: {
    id: 'DEFEAT_SYNTAX_SLIME_KING',
    nombre: 'Depurador de Reyes',
    descripcion: 'Has derrotado al Rey Slime de Sintaxis.',
  },
  DEFEAT_CAVE_BAT_MATRIARCH: {
    id: 'DEFEAT_CAVE_BAT_MATRIARCH',
    nombre: 'Silenciador de Ecos',
    descripcion: 'Has derrotado a la Matriarca Murciélago.',
  },
  DEFEAT_FOREST_WOLF_ALPHA: {
    id: 'DEFEAT_FOREST_WOLF_ALPHA',
    nombre: 'Líder de la Manada',
    descripcion: 'Has derrotado al Lobo Alfa del Bosque.',
  },
  DEFEAT_MOUNTAIN_GOLEM_GUARDIAN: {
    id: 'DEFEAT_MOUNTAIN_GOLEM_GUARDIAN',
    nombre: 'Rompe-montañas',
    descripcion: 'Has derrotado al Guardián Golem de la Cumbre.',
  },
  DEFEAT_PROLOGUE_BOSS: {
    id: 'DEFEAT_PROLOGUE_BOSS',
    nombre: 'Compilador Exitoso',
    descripcion: 'Has derrotado al Compilador Corrupto y completado el Prólogo.',
  },

  // --- Logros de Economía ---
  RICH_ADVENTURER_1: {
    id: 'RICH_ADVENTURER_1',
    nombre: 'Bolsillos Llenos',
    descripcion: 'Acumula 10,000 Codex.',
  },
};
