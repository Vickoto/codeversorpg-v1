/**
 * @fileOverview Grimorio del Asesino (Versión 2.1).
 * Calibrado con escalado de atributos correcto.
 */

import type { Habilidad } from '@/lib/types';

// --- Elección Nivel 1 ---
export const ATAQUE_FURTIVO: Habilidad = {
    id: 'skill-assassin-stealth-attack',
    nombre: 'Ataque Furtivo',
    descripcion: 'Un ataque sorpresa que inflige daño masivo si se usa en el primer turno de combate.',
    costeEnergia: 25,
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'agilidad', modificador: 1.2 }, { atributo: 'fuerza', modificador: 0.5 }],
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [2,2,3,3,4],
      efectosPorNivel: { valor: [50, 60, 70, 85, 100] }
    }
};

export const MAESTRIA_EN_SIGILO: Habilidad = {
    id: 'skill-assassin-passive-stealth-mastery',
    nombre: 'Maestría en Sigilo',
    descripcion: 'Tus movimientos son más silenciosos y efectivos. Aumenta tu Agilidad permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 1,
    maestria: {
      nivel: 1,
      costeMejora: [1,2,2,3,3],
      efectosPorNivel: { valor: [2,3,4,5,6] }
    }
};

// --- Elección Nivel 3 ---
export const DAGA_VELOZ: Habilidad = {
    id: 'skill-assassin-swift-dagger',
    nombre: 'Daga Veloz',
    descripcion: 'Un ataque de bajo daño pero con muy alta prioridad de turno.',
    costeEnergia: 10,
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'agilidad', modificador: 0.8 }],
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 3,
    maestria: {
      nivel: 1,
      costeMejora: [2,2,3,3,4],
      efectosPorNivel: { valor: [18, 22, 26, 30, 35] }
    }
};

export const VENAS_NEGRAS: Habilidad = {
    id: 'skill-assassin-passive-black-veins',
    nombre: 'Venas Negras',
    descripcion: 'La ponzoña corre por tus venas. Aumenta el daño de tus venenos un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 3,
    maestria: {
        nivel: 1,
        costeMejora: [2,2,3,3,4],
        efectosPorNivel: { valor: [5, 8, 11, 15, 20] }
    }
};


// --- Elección Nivel 5 ---
export const CUCHILLO_ENVENENADO: Habilidad = {
    id: 'skill-assassin-poison-knife',
    nombre: 'Cuchillo Envenenado',
    descripcion: 'Aplica un veneno de larga duración que inflige daño por turno.',
    costeEnergia: 15,
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'destreza', modificador: 0.5 }],
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 5,
    maestria: {
      nivel: 1,
      costeMejora: [2,3,3,4,4],
      efectosPorNivel: { valor: [15, 20, 25, 30, 35] }
    }
};

export const REFLEJOS_DE_PREDATOR: Habilidad = {
    id: 'skill-assassin-passive-predator-reflexes',
    nombre: 'Reflejos de Depredador',
    descripcion: 'Tu cuerpo reacciona antes que tu mente. Aumenta tu probabilidad de Evasión permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 5,
    maestria: {
        nivel: 1,
        costeMejora: [2,3,3,4,4],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7] }
    }
};


// --- Elección Nivel 8 ---
export const BOMBA_DE_HUMO: Habilidad = {
    id: 'skill-assassin-smoke-bomb',
    nombre: 'Bomba de Humo',
    descripcion: 'Lanza una bomba que reduce la precisión de todos los enemigos.',
    costeEnergia: 20,
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos',
    clase: 'assassin',
    nivelRequerido: 8,
     maestria: {
      nivel: 1,
      costeMejora: [3,3,4,4,5],
      efectosPorNivel: { valor: [15, 20, 25, 30, 35] }
    }
};

export const PUNTO_DEBIL: Habilidad = {
    id: 'skill-assassin-passive-weak-spot',
    nombre: 'Punto Débil',
    descripcion: 'Sabes exactamente dónde golpear. Aumenta tu probabilidad de golpe crítico permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 8,
    maestria: {
        nivel: 1,
        costeMejora: [3,3,4,4,5],
        efectosPorNivel: { valor: [1, 2, 3, 4, 5] }
    }
};

// --- Ultimate Nivel 10 ---
export const GOLPE_MORTAL: Habilidad = {
    id: 'skill-assassin-ultimate-execute',
    nombre: 'Golpe Mortal',
    descripcion: 'Inflige un daño masivo si la vida del enemigo está por debajo del 20%.',
    tipo: 'Ultimate',
    escalaCon: [{ atributo: 'fuerza', modificador: 2.0 }, { atributo: 'agilidad', modificador: 1.5 }],
    objetivo: 'Enemigo',
    clase: 'assassin',
    reutilizacionEnTurnos: 4,
    nivelRequerido: 10,
    maestria: {
        nivel: 1,
        costeMejora: [5, 7],
        efectosPorNivel: { valor: ["20%", "30%", "40%"] }
    }
};

// --- Elección Nivel 12 ---
export const EVISCERAR: Habilidad = {
    id: 'skill-assassin-eviscerate',
    nombre: 'Eviscerar',
    descripcion: 'Un ataque vicioso que inflige más daño si el objetivo está sangrando o envenenado.',
    costeEnergia: 30,
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }, { atributo: 'destreza', modificador: 0.8 }],
    objetivo: 'Enemigo',
    clase: 'assassin',
    nivelRequerido: 12,
    maestria: {
        nivel: 1,
        costeMejora: [4,4,5,5,6],
        efectosPorNivel: { valor: [60, 70, 85, 100, 120] }
    }
};

export const DANZA_DE_LAS_SOMBRAS: Habilidad = {
    id: 'skill-assassin-passive-shadow-dance',
    nombre: 'Danza de las Sombras',
    descripcion: 'Cada vez que esquivas un ataque, ganas un pequeño bonus de agilidad para tu siguiente turno.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 12,
    maestria: {
        nivel: 1,
        costeMejora: [4,4,5,5,6],
        efectosPorNivel: { valor: [5, 7, 9, 12, 15] }
    }
};

// --- Elección Nivel 15 ---
export const BOMBA_CEGADORA: Habilidad = {
    id: 'skill-assassin-blinding-bomb',
    nombre: 'Bomba Cegadora',
    descripcion: 'Una explosión de luz que reduce la probabilidad de crítico de los enemigos.',
    costeEnergia: 25,
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos',
    clase: 'assassin',
    nivelRequerido: 15,
    maestria: {
        nivel: 1,
        costeMejora: [4,5,6],
        efectosPorNivel: { valor: [10, 15, 20] }
    }
};

export const ACEITE_LETAL: Habilidad = {
    id: 'skill-assassin-passive-lethal-oil',
    nombre: 'Aceite Letal',
    descripcion: 'Tus armas están siempre cubiertas de una fina capa de ponzoña. Tus ataques básicos tienen una probabilidad de envenenar.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 15,
    maestria: {
        nivel: 1,
        costeMejora: [4,5,6],
        efectosPorNivel: { valor: [10, 15, 20] }
    }
};

// --- Elección Nivel 18 ---
export const DESAPARECER: Habilidad = {
    id: 'skill-assassin-vanish',
    nombre: 'Desaparecer',
    descripcion: 'Te vuelves invisible por 1 turno, haciendo que el próximo ataque contra ti falle garantizado.',
    costeEnergia: 40,
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 18,
    maestria: {
        nivel: 1,
        costeMejora: [5,6,7],
        efectosPorNivel: { valor: [1, 1, 2] } // Turnos de invisibilidad
    }
};

export const MAESTRO_ASESINO: Habilidad = {
    id: 'skill-assassin-passive-master-assassin',
    nombre: 'Maestro Asesino',
    descripcion: 'Has perfeccionado el arte de matar. Aumenta tu daño crítico permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 18,
    maestria: {
        nivel: 1,
        costeMejora: [5,6,7],
        efectosPorNivel: { valor: [10, 15, 20] } // % de daño crítico
    }
};

// --- Ultimate Nivel 20 ---
export const MARCA_DE_LA_MUERTE: Habilidad = {
    id: 'skill-assassin-ultimate-mark-of-death',
    nombre: 'Marca de la Muerte',
    descripcion: 'Marcas a un enemigo. Durante 3 turnos, todos los ataques contra él son golpes críticos garantizados.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'assassin',
    reutilizacionEnTurnos: 10,
    nivelRequerido: 20,
    maestria: {
        nivel: 1,
        costeMejora: [10],
        efectosPorNivel: { valor: ["3 turnos", "4 turnos"] }
    }
};

// --- Elección Nivel 22 ---
export const RAFAGA_DE_ACERO: Habilidad = {
    id: 'skill-assassin-flurry-of-steel',
    nombre: 'Ráfaga de Acero',
    descripcion: 'Lanzas una lluvia de dagas que golpea a todos los enemigos.',
    costeEnergia: 50,
    tipo: 'Daño Físico',
    escalaCon: [{ atributo: 'destreza', modificador: 1.0 }],
    objetivo: 'Todos los Enemigos',
    clase: 'assassin',
    nivelRequerido: 22,
    maestria: {
        nivel: 1,
        costeMejora: [8],
        efectosPorNivel: { valor: [70, 90] }
    }
};

export const SANGRE_FRIA: Habilidad = {
    id: 'skill-assassin-passive-cold-blood',
    nombre: 'Sangre Fría',
    descripcion: 'Permaneces calmado en el caos. Aumenta tu resistencia a estados alterados.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'assassin',
    nivelRequerido: 22,
    maestria: {
        nivel: 1,
        costeMejora: [8],
        efectosPorNivel: { valor: [15, 25] }
    }
};


export const ASSASSIN_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [ATAQUE_FURTIVO, MAESTRIA_EN_SIGILO],
    3: [DAGA_VELOZ, VENAS_NEGRAS],
    5: [CUCHILLO_ENVENENADO, REFLEJOS_DE_PREDATOR],
    8: [BOMBA_DE_HUMO, PUNTO_DEBIL],
    12: [EVISCERAR, DANZA_DE_LAS_SOMBRAS],
    15: [BOMBA_CEGADORA, ACEITE_LETAL],
    18: [DESAPARECER, MAESTRO_ASESINO],
    22: [RAFAGA_DE_ACERO, SANGRE_FRIA],
};


export const ALL_ASSASSIN_SKILLS = [
    ATAQUE_FURTIVO, MAESTRIA_EN_SIGILO,
    DAGA_VELOZ, VENAS_NEGRAS,
    CUCHILLO_ENVENENADO, REFLEJOS_DE_PREDATOR,
    BOMBA_DE_HUMO, PUNTO_DEBIL,
    GOLPE_MORTAL,
    EVISCERAR, DANZA_DE_LAS_SOMBRAS,
    BOMBA_CEGADORA, ACEITE_LETAL,
    DESAPARECER, MAESTRO_ASESINO,
    MARCA_DE_LA_MUERTE,
    RAFAGA_DE_ACERO, SANGRE_FRIA
];
