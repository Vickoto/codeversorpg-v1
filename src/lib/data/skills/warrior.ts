/**
 * @fileOverview Grimorio del Guerrero (Versión 2.2).
 * Calibrado con escalado de atributos correcto.
 * Se corrige el objetivo de "Segundo Aliento" a Aliado.
 */

import type { Habilidad } from '@/lib/types';

// --- Elección Nivel 1 ---
export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-strike',
    nombre: 'Corte Poderoso',
    descripcion: 'Un golpe brutal que inflige un alto daño físico a un único enemigo.',
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 1,
    costeEnergia: 20,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [40, 50, 60, 70, 85] }
    }
};

export const BRAVURA_DEL_GUERRERO: Habilidad = {
    id: 'skill-warrior-passive-bravery',
    nombre: 'Bravura del Guerrero',
    descripcion: 'Tu coraje en combate te hace más resistente. Aumenta tu Fuerza permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'fuerza', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3, 3],
      efectosPorNivel: { valor: [2, 3, 4, 5, 6] }
    }
};

// --- Elección Nivel 3 ---
export const GRITO_DE_GUERRA: Habilidad = {
    id: 'skill-warrior-war-cry',
    nombre: 'Grito de Guerra',
    descripcion: 'Lanzas un grito que aumenta tu Ataque Físico por 3 turnos.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 3,
    costeEnergia: 25,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: [15, 20, 25, 30, 35] }
    }
};

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-passive-iron-skin',
    nombre: 'Piel de Hierro',
    descripcion: 'Tu piel se endurece con cada batalla. Aumenta tu Defensa Física permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'defensaFisica', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 3,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3, 4],
      efectosPorNivel: { valor: [10, 15, 20, 25, 30] }
    }
};

// --- Elección Nivel 5 ---
export const PROVOCAR: Habilidad = {
    id: 'skill-warrior-provoke',
    nombre: 'Provocar',
    descripcion: 'Desafías al enemigo, forzándolo a atacarte durante 2 turnos.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 5,
    costeEnergia: 15,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 4],
      efectosPorNivel: { valor: ["2 turnos", "3 turnos", "3 turnos"] }
    }
};

export const VIGOR_DE_COMBATE: Habilidad = {
    id: 'skill-warrior-passive-combat-vigor',
    nombre: 'Vigor de Combate',
    descripcion: 'La adrenalina del combate te revitaliza. Aumenta tu Energía máxima permanentemente.',
    tipo: 'Pasiva',
    escalaCon: [{ atributo: 'energiaMax', modificador: 1 }],
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 5,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: [20, 30, 40, 50, 60] }
    }
};

// --- Elección Nivel 8 ---
export const GOLPE_DE_ESCUDO: Habilidad = { id: 'skill-warrior-shield-bash', nombre: 'Golpe de Escudo', descripcion: 'Golpea con tu escudo, con probabilidad de aturdir.', tipo: 'Daño Físico', escalaCon: [{ atributo: 'defensaFisica', modificador: 0.5 }], objetivo: 'Enemigo', clase: 'warrior', nivelRequerido: 8, costeEnergia: 22, maestria: { nivel: 1, costeMejora: [3,3,4,4,5], efectosPorNivel: { valor: [25,30,35,40,45] }}};
export const ENTRENAMIENTO_CON_ARMADURA: Habilidad = { id: 'skill-warrior-passive-armor-training', nombre: 'Entrenamiento con Armadura', descripcion: 'Reduce la penalización de agilidad por armaduras pesadas.', tipo: 'Pasiva', objetivo: 'Propio', clase: 'warrior', nivelRequerido: 8, maestria: { nivel: 1, costeMejora: [3,3,4,4,5], efectosPorNivel: { valor: [10,15,20,25,30] }}};


// --- Ultimate Nivel 10 ---
export const IRA_DEL_BERSERKER: Habilidad = {
    id: 'skill-warrior-ultimate-berserker-rage',
    nombre: 'Ira del Berserker',
    descripcion: 'Desatas una furia incontrolable, aumentando drásticamente tu daño y velocidad de ataque, pero reduciendo tu defensa por 3 turnos.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 8,
    maestria: {
        nivel: 1,
        costeMejora: [5, 7],
        efectosPorNivel: { valor: ["+30% Daño", "+40% Daño", "+50% Daño"] }
    }
};

// --- Elección Nivel 12 ---
export const SEGUNDO_ALIENTO: Habilidad = { id: 'skill-warrior-second-wind', nombre: 'Segundo Aliento', descripcion: 'Recuperas una porción de tu vida en medio del combate.', tipo: 'Curación', escalaCon: [{ atributo: 'vitalidad', modificador: 1.2 }], objetivo: 'Aliado', clase: 'warrior', nivelRequerido: 12, costeEnergia: 30, maestria: { nivel: 1, costeMejora: [4,4,5,5,6], efectosPorNivel: { valor: [50,65,80,100,120] }}};
export const MAESTRIA_EN_ARMAS: Habilidad = { id: 'skill-warrior-passive-weapon-mastery', nombre: 'Maestría en Armas', descripcion: 'Tu dominio con las armas aumenta tu probabilidad de crítico.', tipo: 'Pasiva', escalaCon: [{ atributo: 'probCritico', modificador: 1 }], objetivo: 'Propio', clase: 'warrior', nivelRequerido: 12, maestria: { nivel: 1, costeMejora: [4,4,5,5,6], efectosPorNivel: { valor: [1,2,3,4,5] }}};

// --- Elección Nivel 15 ---
export const EJECUCION: Habilidad = { id: 'skill-warrior-execute', nombre: 'Ejecución', descripcion: 'Inflige más daño a enemigos con poca vida.', tipo: 'Daño Físico', escalaCon: [{ atributo: 'fuerza', modificador: 1.8 }], objetivo: 'Enemigo', clase: 'warrior', nivelRequerido: 15, costeEnergia: 35, maestria: { nivel: 1, costeMejora: [4,5,6], efectosPorNivel: { valor: [1.2,1.3,1.5] }}};
export const VOLUNTAD_INQUEBRANTABLE: Habilidad = { id: 'skill-warrior-passive-unbreakable-will', nombre: 'Voluntad Inquebrantable', descripcion: 'Aumenta tu resistencia a estados alterados.', tipo: 'Pasiva', objetivo: 'Propio', clase: 'warrior', nivelRequerido: 15, maestria: { nivel: 1, costeMejora: [4,5,6], efectosPorNivel: { valor: [10,15,25] }}};

// --- Elección Nivel 18 ---
export const REMOLINO: Habilidad = { id: 'skill-warrior-whirlwind', nombre: 'Remolino', descripcion: 'Un ataque giratorio que golpea a todos los enemigos cercanos.', tipo: 'Daño Físico', escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }], objetivo: 'Todos los Enemigos', clase: 'warrior', nivelRequerido: 18, costeEnergia: 50, maestria: { nivel: 1, costeMejora: [5,6,7], efectosPorNivel: { valor: [60,75,90] }}};
export const REFLEJOS_DE_COMBATE: Habilidad = { id: 'skill-warrior-passive-combat-reflexes', nombre: 'Reflejos de Combate', descripcion: 'Tienes una probabilidad de contraatacar al recibir un golpe físico.', tipo: 'Pasiva', objetivo: 'Propio', clase: 'warrior', nivelRequerido: 18, maestria: { nivel: 1, costeMejora: [5,6,7], efectosPorNivel: { valor: [10,15,20] }}};


// --- Ultimate Nivel 20 ---
export const AVATAR_DE_GUERRA: Habilidad = {
    id: 'skill-warrior-ultimate-war-avatar',
    nombre: 'Avatar de Guerra',
    descripcion: 'Te conviertes en un coloso imparable, aumentando masivamente tu defensa y vitalidad, y atrayendo todos los ataques enemigos por 3 turnos.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 10,
    maestria: {
        nivel: 1,
        costeMejora: [10],
        efectosPorNivel: { valor: ["+50% Defensa", "+75% Defensa"] }
    }
};

// --- Elección Nivel 22 ---
export const DESAFIO_FINAL: Habilidad = { id: 'skill-warrior-final-stand', nombre: 'Desafío Final', descripcion: 'Sobrevives a un golpe letal con 1 HP. Solo una vez por batalla.', tipo: 'Buff', objetivo: 'Propio', clase: 'warrior', nivelRequerido: 22, costeEnergia: 10, maestria: { nivel: 1, costeMejora: [10], efectosPorNivel: { valor: [1] }}};
export const LEYENDA_VIVIENTE: Habilidad = { id: 'skill-warrior-passive-living-legend', nombre: 'Leyenda Viviente', descripcion: 'Tu presencia inspira a tus aliados. Aumenta ligeramente todas sus estadísticas.', tipo: 'Pasiva', objetivo: 'Todos los Aliados', clase: 'warrior', nivelRequerido: 22, maestria: { nivel: 1, costeMejora: [10], efectosPorNivel: { valor: [5] }}};


// --- Estructura de Elección de Habilidades ---
export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, BRAVURA_DEL_GUERRERO],
    3: [GRITO_DE_GUERRA, PIEL_DE_HIERRO],
    5: [PROVOCAR, VIGOR_DE_COMBATE],
    8: [GOLPE_DE_ESCUDO, ENTRENAMIENTO_CON_ARMADURA],
    12: [SEGUNDO_ALIENTO, MAESTRIA_EN_ARMAS],
    15: [EJECUCION, VOLUNTAD_INQUEBRANTABLE],
    18: [REMOLINO, REFLEJOS_DE_COMBATE],
    22: [DESAFIO_FINAL, LEYENDA_VIVIENTE],
};

// --- Exportación de todas las habilidades ---
export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, BRAVURA_DEL_GUERRERO,
    GRITO_DE_GUERRA, PIEL_DE_HIERRO,
    PROVOCAR, VIGOR_DE_COMBATE,
    IRA_DEL_BERSERKER,
    GOLPE_DE_ESCUDO, ENTRENAMIENTO_CON_ARMADURA,
    SEGUNDO_ALIENTO, MAESTRIA_EN_ARMAS,
    EJECUCION, VOLUNTAD_INQUEBRANTABLE,
    REMOLINO, REFLEJOS_DE_COMBATE,
    AVATAR_DE_GUERRA,
    DESAFIO_FINAL, LEYENDA_VIVIENTE,
];
