/**
 * @fileOverview Define las habilidades de PRUEBA para la clase "Guerrero".
 * Este archivo existe solo para el entorno de simulación.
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

export const EMBATE_DE_ESCUDO: Habilidad = {
    id: 'skill-warrior-shield-bash',
    nombre: 'Embate de Escudo',
    descripcion: 'Golpea con tu escudo, infligiendo daño y con probabilidad de aturdir.',
    costeEnergia: 18,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 6,
    valor: 20,
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [20, 25, 30, 35, 40] }
    }
};

export const REPRESALIAS: Habilidad = {
    id: 'skill-warrior-retaliation',
    nombre: 'Represalias',
    descripcion: 'Entra en una postura defensiva. La próxima vez que recibas un ataque físico, contraatacas instantáneamente.',
    costeEnergia: 20,
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 12,
    valor: 1,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 0, 0, 0],
        efectosPorNivel: { valor: [1, 2] }
    }
};

export const SEGAR: Habilidad = {
    id: 'skill-warrior-cleave',
    nombre: 'Segar',
    descripcion: 'Un ataque amplio que golpea a todos los enemigos frente a ti.',
    costeEnergia: 30,
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'warrior',
    nivelRequerido: 14,
    valor: 35,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [35, 42, 50, 60, 75] }
    }
};

export const POSTURA_DEFENSIVA: Habilidad = {
    id: 'skill-warrior-defensive-stance',
    nombre: 'Postura Defensiva',
    descripcion: 'Aumenta tu defensa física y mágica significativamente, pero reduce tu ataque.',
    costeEnergia: 10,
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 18,
    valor: 30, // 30% defensa, -15% ataque
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: [30, 35, 40, 45, 50] }
    }
};

export const EJECUCION: Habilidad = {
    id: 'skill-warrior-execute',
    nombre: 'Ejecución',
    descripcion: 'Inflige más daño cuanto menos vida tiene el enemigo.',
    costeEnergia: 25,
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'warrior',
    nivelRequerido: 20,
    valor: 30, // Daño base
    maestria: {
        nivel: 1,
        costeMejora: [3, 3, 4, 5, 5],
        efectosPorNivel: { valor: [30, 35, 40, 45, 50] }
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

export const MAESTRIA_CON_ESPADA: Habilidad = {
    id: 'skill-warrior-passive-sword-mastery',
    nombre: 'Maestría con Espada',
    descripcion: 'Aumenta el daño infligido con espadas.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 6,
    valor: 5, // 5%
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [5, 7, 10, 13, 16] }
    }
};

export const INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-passive-unbreakable',
    nombre: 'Inquebrantable',
    descripcion: 'Reduce la duración de los efectos de control de masas sobre ti.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 12,
    valor: 15, // 15%
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 4, 4],
        efectosPorNivel: { valor: [15, 20, 25, 30, 35] }
    }
};

export const VETERANO_DE_BATALLA: Habilidad = {
    id: 'skill-warrior-passive-battle-veteran',
    nombre: 'Veterano de Batalla',
    descripcion: 'Ganas un pequeño bonus de defensa por cada enemigo en combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 14,
    valor: 2, // 2% por enemigo
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [2, 2.5, 3, 3.5, 4] }
    }
};

export const MAESTRIA_CON_ARMADURA: Habilidad = {
    id: 'skill-warrior-passive-armor-mastery',
    nombre: 'Maestría con Armadura',
    descripcion: 'Aumenta la efectividad de tu armadura equipada.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 18,
    valor: 10, // 10%
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: [10, 12, 14, 17, 20] }
    }
};

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-passive-iron-skin',
    nombre: 'Piel de Hierro',
    descripcion: 'Reduce una pequeña cantidad de todo el daño físico recibido.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'warrior',
    nivelRequerido: 20,
    valor: 5, // 5
    maestria: {
        nivel: 1,
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [5, 8, 11, 15, 20] }
    }
};

// --- Pares de Elección ---

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [CORTE_PODEROSO, GRITO_DE_GUERRA],
    4: [PROVOCAR, CORAZON_DE_LEON],
    6: [EMBATE_DE_ESCUDO, MAESTRIA_CON_ESPADA],
    8: [GOLPE_HEROICO, SED_DE_SANGRE],
    12: [REPRESALIAS, INQUEBRANTABLE],
    14: [SEGAR, VETERANO_DE_BATALLA],
    18: [POSTURA_DEFENSIVA, MAESTRIA_CON_ARMADURA],
    20: [EJECUCION, PIEL_DE_HIERRO],
};

export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, GRITO_DE_GUERRA, PROVOCAR, GOLPE_HEROICO, FURIA_BERSERKER,
    EMBATE_DE_ESCUDO, REPRESALIAS, SEGAR, POSTURA_DEFENSIVA, EJECUCION,
    CORAZON_DE_LEON, SED_DE_SANGRE, MAESTRIA_CON_ESPADA, INQUEBRANTABLE,
    VETERANO_DE_BATALLA, MAESTRIA_CON_ARMADURA, PIEL_DE_HIERRO,
];
