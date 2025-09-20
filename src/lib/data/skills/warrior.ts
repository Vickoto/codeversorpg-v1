/**
 * @fileOverview Define las habilidades para la clase "Guerrero".
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades Activas ---

export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-strike',
    nombre: 'Corte Poderoso',
    descripcion: 'Un ataque físico potente que consume una cantidad moderada de energía.',
    costeEnergia: 20,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 2,
    valor: 40,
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
    costeEnergia: 25,
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 2,
    valor: 15,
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
    costeEnergia: 10,
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 4,
    valor: 2, // 2 turnos
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 0, 0],
      efectosPorNivel: {
        valor: [2, 3]
      }
    }
};

export const GOLPE_HEROICO: Habilidad = {
    id: 'skill-warrior-heroic-strike',
    nombre: 'Golpe Heroico',
    descripcion: 'Un ataque devastador que tiene una alta probabilidad de ser crítico.',
    costeEnergia: 35,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 8,
    valor: 60,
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
    tipo: 'Ultimate',
    reutilizacionEnTurnos: 5,
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 10,
    valor: 50,
    maestria: {
      nivel: 1,
      costeMejora: [3, 4, 0, 0],
      efectosPorNivel: {
        valor: [50, 65, 80]
      }
    }
};


// --- Habilidades Pasivas ---

export const CORAZON_DE_LEON: Habilidad = {
    id: 'skill-warrior-passive-lionheart',
    nombre: 'Corazón de León',
    descripcion: 'Aumenta los Puntos de Vida máximos de forma permanente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 4,
    valor: 10, // 10% de HP máximo
    maestria: {
      nivel: 1,
      costeMejora: [1, 2, 2, 3],
      efectosPorNivel: {
        valor: [10, 13, 16, 20, 25]
      }
    }
};

export const SED_DE_SANGRE: Habilidad = {
    id: 'skill-warrior-passive-bloodthirst',
    nombre: 'Sed de Sangre',
    descripcion: 'Cura una pequeña cantidad de vida cada vez que infliges daño físico.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 8,
    valor: 5, // 5% del daño infligido
    maestria: {
      nivel: 1,
      costeMejora: [2, 3, 3, 4],
      efectosPorNivel: {
        valor: [5, 7, 9, 12, 15]
      }
    }
};


// --- Pares de Elección ---

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [CORTE_PODEROSO, GRITO_DE_GUERRA],
    4: [PROVOCAR, CORAZON_DE_LEON],
    // Faltan elecciones para niveles superiores
    8: [GOLPE_HEROICO, SED_DE_SANGRE],
};

export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO,
    GRITO_DE_GUERRA,
    PROVOCAR,
    GOLPE_HEROICO,
    FURIA_BERSERKER,
    CORAZON_DE_LEON,
    SED_DE_SANGRE,
];
