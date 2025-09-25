/**
 * @fileOverview Habilidades del Mago para los niveles 21 a 30.
 * RE-FORJADO: Se han reemplazado habilidades con lógicas rotas por mecánicas
 * consistentes con el motor de juego actual.
 */

import type { Habilidad } from '@/lib/types';

// --- Nivel 21 ---
export const RAYO_BIFURCADO: Habilidad = {
    id: 'skill-mage-chain-lightning', // Mantenemos ID para consistencia
    nombre: 'Rayo Bifurcado',
    descripcion: 'Un rayo que golpea a un objetivo y tiene una alta probabilidad de bifurcarse, golpeando al mismo objetivo una segunda vez con un 50% de poder.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 21,
    costeMana: 35,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.8 }],
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: [110, 130, 155, 180, 210, 240] },
    },
};

export const MENTE_CALMADA: Habilidad = {
    id: 'skill-mage-calm-mind',
    nombre: 'Mente Calmada',
    descripcion: 'Aumenta permanentemente tu resistencia a la Confusión y al Silencio.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 21,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['+5%', '+7%', '+10%', '+13%', '+17%', '+20%'] },
    },
};

// --- Nivel 23 ---
export const SIFON_DE_MANA: Habilidad = {
    id: 'skill-mage-mana-transmute', // Mantenemos ID
    nombre: 'Sifón de Maná',
    descripcion: 'Inflige daño arcano a un enemigo y restaura tu maná en un 20% del daño infligido.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 23,
    costeMana: 12,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [40, 50, 60, 75, 90, 110] }, // Daño base
    },
};

export const ABSORCION_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-absorption',
    nombre: 'Absorción Arcana',
    descripcion: 'Tienes un 10% de probabilidad de restaurar Maná igual a un porcentaje del daño mágico recibido. Este porcentaje aumenta con la maestría.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 23,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['20%', '23%', '26%', '30%', '35%', '40%'] },
    },
};

// --- Nivel 25 ---
export const MURO_DE_FUEGO: Habilidad = {
    id: 'skill-mage-firewall',
    nombre: 'Muro de Fuego',
    descripcion: 'Crea un muro de llamas que inflige daño de Quemadura a todos los enemigos durante 3 turnos.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 25,
    costeMana: 40,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: [25, 30, 35, 40, 50, 60] },
    },
};

export const PRESENCIA_ABRASADORA: Habilidad = {
    id: 'skill-mage-scorching-presence',
    nombre: 'Presencia Abrasadora',
    descripcion: 'Pasivamente, los enemigos que te atacan cuerpo a cuerpo tienen una probabilidad de sufrir Quemadura.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 25,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['10%', '12%', '15%', '18%', '22%', '25%'] },
    },
};

// --- Nivel 27 ---
export const TORRENTE_ARCANO: Habilidad = {
    id: 'skill-mage-teleport', // ID mantenido de Teleportación para evitar conflictos
    nombre: 'Torrente Arcano',
    descripcion: 'Una habilidad de daño medio que no tiene efectos secundarios llamativos, pero posee una ventaja clave: su coste de maná es excepcionalmente bajo. Es el hechizo más eficiente del arsenal del Mago en términos de daño por punto de maná.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 27,
    costeMana: 15,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.7 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [130, 155, 180, 210, 245, 280] },
    },
};

export const FLUJO_DE_PODER: Habilidad = {
    id: 'skill-mage-power-flow',
    nombre: 'Flujo de Poder',
    descripcion: 'Pasivamente, cada vez que lanzas un hechizo, tienes una probabilidad de que el siguiente cueste 0 Maná.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 27,
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: ['5%', '6%', '7%', '8%', '10%', '12%'] },
    },
};

// --- Nivel 29 ---
export const DRENAR_MANA: Habilidad = {
    id: 'skill-mage-mana-drain',
    nombre: 'Drenar Maná',
    descripcion: 'Roba una pequeña cantidad de Maná a un enemigo.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 29,
    costeMana: 5,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.5 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [20, 25, 30, 35, 40, 50] },
    },
};

export const VOLUNTAD_DE_HIERRO: Habilidad = {
    id: 'skill-mage-iron-will',
    nombre: 'Voluntad de Hierro',
    descripcion: 'Aumenta pasivamente tu resistencia a ser interrumpido.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 29,
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['+10%', '+12%', '+15%', '+20%', '+25%', '+30%'] },
    },
};

// --- Nivel 30 (Ultimate) ---
export const TORMENTA_DE_HIELO: Habilidad = {
    id: 'skill-mage-blizzard',
    nombre: 'TormentA de Hielo',
    descripcion: 'Crea una tormenta de hielo que daña a todos los enemigos y tiene una alta probabilidad de Congelarlos por 1 turno.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 30,
    reutilizacionEnTurnos: 10,
    escalaCon: [{ atributo: 'inteligencia', modificador: 3.0 }],
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: [220, 260, 300, 350, 410, 480] },
    },
};

export const AVATAR_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-avatar',
    nombre: 'Avatar Arcano',
    descripcion: 'Te transformas en un ser de energía pura por 3 turnos, aumentando drásticamente tu daño mágico y reduciendo el coste de maná.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 30,
    esUltimate: true,
    reutilizacionEnTurnos: 12,
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['+25% Daño', '+30% Daño', '+35% Daño', '+40% Daño', '+50% Daño', '+60% Daño'] },
    },
};


export const MAGE_SKILLS_21_30: Habilidad[] = [
    RAYO_BIFURCADO, MENTE_CALMADA,
    SIFON_DE_MANA, ABSORCION_ARCANA,
    MURO_DE_FUEGO, PRESENCIA_ABRASADORA,
    TORRENTE_ARCANO, FLUJO_DE_PODER,
    DRENAR_MANA, VOLUNTAD_DE_HIERRO,
    TORMENTA_DE_HIELO, AVATAR_ARCANO,
];
