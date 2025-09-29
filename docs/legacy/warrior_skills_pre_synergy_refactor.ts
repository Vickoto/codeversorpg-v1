/**
 * @fileOverview Pergamino del Recuerdo: Habilidades del Guerrero (Pre-Sinergia).
 * Contiene el código del grimorio del Guerrero antes de la gran refundación
 * del sistema de sinergia entre habilidades activas y pasivas.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1 ---
export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-cleave',
    nombre: 'Corte Poderoso',
    descripcion: 'Un ataque brutal que consume mucha energía pero inflige daño masivo a un solo objetivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    costeEnergia: 20,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    maestria: {
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: [40, 50, 65, 80, 100, 125] },
    },
};

export const FURIA_CONTROLADA: Habilidad = {
    id: 'skill-warrior-controlled-fury',
    nombre: 'Furia Controlada',
    descripcion: 'Aumenta permanentemente la Fuerza base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'fuerza', modificador: 2 }],
    maestria: {
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7, 9] },
    },
};

// --- Habilidades de Nivel de Job 3 ---
export const GOLPE_DE_ESCUDO: Habilidad = {
    id: 'skill-warrior-shield-bash',
    nombre: 'Golpe de Escudo',
    descripcion: 'Un golpe contundente con el escudo que inflige daño y puede aturdir al enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    costeEnergia: 15,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.25, duracion: 1, valorFijo: '25%' }],
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { 
            valor: [25, 30, 35, 40, 45, 50],
            valorEfectoSecundario: [5, 10, 15, 20, 25] // Bono porcentual a la probabilidad
        },
    },
};

export const VOLUNTAD_DE_ACERO: Habilidad = {
    id: 'skill-warrior-iron-will',
    nombre: 'Voluntad de Acero',
    descripcion: 'Fortalece tu determinación, aumentando permanentemente la probabilidad de éxito de tus efectos de aturdimiento.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 3,
    maestria: {
        costeMejora: [1, 2, 2, 3, 3],
        efectosPorNivel: { valor: ['2%', '4%', '6%', '8%', '10%'] },
    },
};


// --- Habilidades de Nivel de Job 5 ---
export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep',
    nombre: 'Barrido Ciclónico',
    descripcion: 'Un ataque giratorio que golpea a todos los enemigos adyacentes.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    costeEnergia: 25,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [30, 40, 50, 60, 75, 90] },
    },
};

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-iron-skin',
    nombre: 'Piel de Hierro',
    descripcion: 'Aumenta permanentemente la Defensa Física base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'defensaFisica', modificador: 1 }],
    maestria: {
        costeMejora: [1, 2, 2, 3, 3],
        efectosPorNivel: { valor: [5, 8, 11, 14, 18, 22] },
    },
};

// --- Habilidades de Nivel de Job 7 ---
export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento',
    descripcion: 'Recupera una pequeña cantidad de HP. Su efectividad aumenta con tu Vitalidad.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    costeEnergia: 18,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    maestria: {
        costeMejora: [2, 2, 3, 4, 4],
        efectosPorNivel: { valor: [50, 65, 80, 100, 120, 145] },
    },
};

export const VIGOR_INAGOTABLE: Habilidad = {
    id: 'skill-warrior-tireless-vigor',
    nombre: 'Vigor Inagotable',
    descripcion: 'Tus reservas de energía son más profundas. Aumenta tu Energía Máxima en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['5%', '8%', '11%', '15%', '20%', '25%'] },
    },
};


// --- Habilidades de Nivel de Job 10 (Ultimate) ---
export const BARRIDO_CICLONICO_ULTIMATE: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-ultimate',
    nombre: 'Barrido Ciclónico',
    descripcion: 'Un ataque giratorio que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: [80, 100, 125, 150, 180, 210] },
    },
};

export const INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-unbreakable',
    nombre: 'Inquebrantable',
    descripcion: 'Reduce pasivamente todo el daño físico recibido.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    esUltimate: true,
    maestria: {
        costeMejora: [2, 3, 4, 5, 6],
        efectosPorNivel: { valor: ['3%', '4%', '5%', '6%', '8%', '10%'] },
    },
};

// --- Habilidades de Nivel de Job 20 (Ultimate) ---
export const ULTIMA_DEFENSA: Habilidad = {
    id: 'skill-warrior-last-stand',
    nombre: 'Última Defensa',
    descripcion: 'Te vuelves inmune al daño por 1 turno. Si tu HP es bajo, dura 2 turnos.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 10,
    maestria: {
        costeMejora: [6, 7, 8, 9, 12],
        efectosPorNivel: { valor: [] }, // El efecto es binario, no escala en poder.
    },
};

export const HOJA_DEL_BERSERKER: Habilidad = {
    id: 'skill-warrior-berserker-blade',
    nombre: 'Hoja del Berserker',
    descripcion: 'Aumenta masivamente tu daño a costa de reducir tu defensa por 3 turnos.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 20,
    esUltimate: true,
    reutilizacionEnTurnos: 8,
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['+50% Daño, -30% Defensa', '+60% Daño, -25% Defensa', '+70% Daño, -25% Defensa', '+80% Daño, -20% Defensa', '+100% Daño, -20% Defensa'] },
    },
};

export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, FURIA_CONTROLADA,
    GOLPE_DE_ESCUDO, VOLUNTAD_DE_ACERO,
    BARRIDO_CICLONICO, PIEL_DE_HIERRO,
    SEGUNDO_ALIENTO, VIGOR_INAGOTABLE,
    BARRIDO_CICLONICO_ULTIMATE, INQUEBRANTABLE,
    ULTIMA_DEFENSA, HOJA_DEL_BERSERKER
];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO, VOLUNTAD_DE_ACERO],
    5: [BARRIDO_CICLONICO, PIEL_DE_HIERRO],
    7: [SEGUNDO_ALIENTO, VIGOR_INAGOTABLE],
    10: [BARRIDO_CICLONICO_ULTIMATE, INQUEBRANTABLE],
    20: [ULTIMA_DEFENSA, HOJA_DEL_BERSERKER],
};
