/**
 * @fileOverview Define las habilidades para la clase "Guerrero".
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Individuales ---

export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-strike',
    nombre: 'Corte Poderoso',
    descripcion: 'Un ataque físico potente que consume una cantidad moderada de energía.',
    costePP: 8,
    tipo: 'Daño Físico',
    valor: 40,
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 2,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [40, 50, 62, 75, 90]
      }
    }
};

export const GRITO_DE_GUERRA: Habilidad = {
    id: 'skill-warrior-war-cry',
    nombre: 'Grito de Guerra',
    descripcion: 'Aumenta la Fuerza del Guerrero durante 3 turnos.',
    costePP: 10,
    tipo: 'Buff',
    valor: 15,
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 2,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [15, 18, 22, 26, 30]
      }
    }
};

export const PROVOCAR: Habilidad = {
    id: 'skill-warrior-taunt',
    nombre: 'Provocar',
    descripcion: 'Obliga a un enemigo a atacar al Guerrero durante 2 turnos.',
    costePP: 6,
    tipo: 'Debuff',
    valor: 2,
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 4,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 0, 0],
      efectosPorNivel: {
        valor: [2, 3]
      }
    }
};

export const ESCUDO_DE_ACERO: Habilidad = {
    id: 'skill-warrior-steel-shield',
    nombre: 'Escudo de Acero',
    descripcion: 'Reduce el próximo daño físico recibido en un 50%.',
    costePP: 7,
    tipo: 'Buff',
    valor: 50,
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 4,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [50, 55, 60, 65, 75]
      }
    }
};

export const DOBLE_CORTE: Habilidad = {
    id: 'skill-warrior-double-strike',
    nombre: 'Doble Corte',
    descripcion: 'Golpea al enemigo dos veces con ataques rápidos.',
    costePP: 12,
    tipo: 'Daño Físico',
    valor: 30, // 30 de daño por cada golpe
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 6,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 3],
      efectosPorNivel: {
        valor: [30, 35, 40, 45, 52]
      }
    }
};

export const ROMPE_DEFENSAS: Habilidad = {
    id: 'skill-warrior-sunder-armor',
    nombre: 'Rompe Defensas',
    descripcion: 'Un golpe poderoso que reduce la defensa física del enemigo.',
    costePP: 9,
    tipo: 'Daño Físico',
    valor: 25, // Daño inicial
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 6,
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
       efectosPorNivel: {
        valor: [25, 30, 35, 40, 45]
      }
    }
};

export const VOLUNTAD_INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-unbreakable-will',
    nombre: 'Voluntad Inquebrantable',
    descripcion: 'Aumenta enormemente la defensa física y mágica por 1 turno.',
    costePP: 15,
    tipo: 'Buff',
    valor: 75,
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 8,
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4],
       efectosPorNivel: {
        valor: [75, 80, 85, 90, 100]
      }
    }
};

export const GOLPE_HEROICO: Habilidad = {
    id: 'skill-warrior-heroic-strike',
    nombre: 'Golpe Heroico',
    descripcion: 'Un ataque devastador que tiene una alta probabilidad de ser crítico.',
    costePP: 18,
    tipo: 'Daño Físico',
    valor: 60,
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 8,
    maestria: {
      nivel: 1,
      costeMejora: [2, 2, 3, 4],
       efectosPorNivel: {
        valor: [60, 70, 85, 100, 120]
      }
    }
};

export const FURIA_BERSERKER: Habilidad = {
    id: 'skill-warrior-ultimate-berserk',
    nombre: 'Furia Berserker',
    descripcion: 'Aumenta el ataque físico masivamente a costa de reducir la defensa.',
    costePP: 0,
    tipo: 'Ultimate',
    valor: 50, // 50% de aumento de ataque
    objetivo: 'Propio',
    clase: 'warrior',
    reutilizacionEnTurnos: 5,
    nivelRequerido: 10,
    maestria: {
      nivel: 1,
      costeMejora: [3, 4, 0, 0],
      efectosPorNivel: {
        valor: [50, 65, 80]
      }
    }
};

// --- Pares de Elección ---

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [CORTE_PODEROSO, GRITO_DE_GUERRA],
    4: [PROVOCAR, ESCUDO_DE_ACERO],
    6: [DOBLE_CORTE, ROMPE_DEFENSAS],
    8: [VOLUNTAD_INQUEBRANTABLE, GOLPE_HEROICO],
};

export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO,
    GRITO_DE_GUERRA,
    PROVOCAR,
    ESCUDO_DE_ACERO,
    DOBLE_CORTE,
    ROMPE_DEFENSAS,
    VOLUNTAD_INQUEBRANTABLE,
    GOLPE_HEROICO,
    FURIA_BERSERKER
];
