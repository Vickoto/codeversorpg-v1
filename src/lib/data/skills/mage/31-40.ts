/**
 * @fileOverview Habilidades del Mago para los niveles 31 a 40.
 * RE-FORJADO: Se han reemplazado habilidades con lógicas rotas por mecánicas
 * consistentes con el motor de juego actual.
 */

import type { Habilidad } from '@/lib/types';

// --- Nivel 31 ---
export const SINGULARIDAD_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-singularity',
    nombre: 'Singularidad Arcana',
    descripcion: 'Concentra una inmensa cantidad de energía en un punto, infligiendo daño masivo a un solo objetivo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 31,
    costeMana: 45,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.2 }],
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: [180, 210, 240, 275, 315, 360] },
    },
};

export const AFINIDAD_CON_EL_VACIO: Habilidad = {
    id: 'skill-mage-void-affinity',
    nombre: 'Afinidad con el Vacío',
    descripcion: 'Infliges daño adicional a enemigos con menos del 30% de vida.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 31,
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['+5%', '+7%', '+9%', '+12%', '+15%', '+20%'] },
    },
};

// --- Nivel 33 ---
export const SOBRECARGA_ARCANA: Habilidad = {
    id: 'skill-mage-dispel-magic', // Mantenemos ID
    nombre: 'Sobrecarga Arcana',
    descripcion: 'Golpea a un enemigo con energía inestable, infligiendo daño y aplicando "Vulnerabilidad Mágica", que aumenta todo el daño mágico recibido un 15% por 3 turnos.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 33,
    costeMana: 30,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: [120, 140, 160, 185, 210, 240] },
    },
};

export const RESISTENCIA_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-resistance',
    nombre: 'Resistencia Arcana',
    descripcion: 'Aumenta permanentemente tu Defensa Mágica base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 33,
    escalaCon: [{ atributo: 'defensaMagica', modificador: 1 }],
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: [5, 8, 11, 15, 20, 25] },
    },
};

// --- Nivel 35 ---
export const COMETA_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-comet',
    nombre: 'Cometa Arcano',
    descripcion: 'Marca a un enemigo. Al final del siguiente turno del mago, un cometa cae sobre el objetivo infligiendo daño masivo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 35,
    costeMana: 50,
    escalaCon: [{ atributo: 'inteligencia', modificador: 3.0 }],
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: [250, 300, 350, 410, 470, 540] },
    },
};

export const PRESTEZA_MENTAL: Habilidad = {
    id: 'skill-mage-mental-quickness',
    nombre: 'Presteza Mental',
    descripcion: 'Aumenta pasivamente la velocidad de lanzamiento de hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 35,
    escalaCon: [{atributo: 'velocidadAtaque', modificador: 0.01}],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '7%'] },
    },
};

// --- Nivel 37 ---
export const ESPEJISMO: Habilidad = {
    id: 'skill-mage-mirror-image',
    nombre: 'Espejismo',
    descripcion: 'Crea 2 copias ilusorias de ti mismo. Cada copia tiene una probabilidad de interceptar un ataque dirigido a ti antes de desaparecer.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 37,
    costeMana: 40,
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['20% interc.', '25% interc.', '30% interc.', '35% interc.', '40% interc.', '50% interc.'] },
    },
};

export const ALMA_CONGELADA: Habilidad = {
    id: 'skill-mage-frozen-soul',
    nombre: 'Alma Congelada',
    descripcion: 'Tus hechizos de Hielo tienen una probabilidad de aplicar Congelación durante más tiempo.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 37,
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+10% prob.', '+12% prob.', '+15% prob.', '+15% prob. +1 turno', '+20% prob. +1 turno', '+25% prob. +1 turno'] },
    },
};

// --- Nivel 39 ---
export const DEVORAR_MAGIA: Habilidad = {
    id: 'skill-mage-spell-steal', // Mantenemos ID
    nombre: 'Devorar Magia',
    descripcion: 'Entras en un estado de absorción por 2 turnos. Cada vez que infliges daño mágico, te curas un 15% del daño infligido.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 39,
    costeMana: 35,
    maestria: {
        costeMejora: [4, 5, 5, 6, 6],
        efectosPorNivel: { valor: ['15%', '18%', '21%', '25%', '30%', '35%'] },
    },
};

export const NUCLEO_IGNEO: Habilidad = {
    id: 'skill-mage-molten-core',
    nombre: 'Núcleo Ígneo',
    descripcion: 'Tus hechizos de Fuego tienen una probabilidad de aplicar una quemadura más potente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 39,
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+10% daño', '+12% daño', '+15% daño', '+18% daño', '+22% daño', '+25% daño'] },
    },
};


// --- Nivel 40 (Ultimate) ---
export const ALTERAR_TIEMPO: Habilidad = {
    id: 'skill-mage-time-warp',
    nombre: 'Alterar Tiempo',
    descripcion: 'Otorga a todos los aliados un turno de acción adicional inmediatamente.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Aliados',
    clase: 'mage',
    nivelRequerido: 40,
    reutilizacionEnTurnos: 15,
    maestria: {
        costeMejora: [6, 7, 8, 9, 11],
        efectosPorNivel: { valor: ['Turno extra', 'Turno extra', 'Turno extra', 'Turno extra', 'Turno extra'] },
    },
};

export const PODER_ARCANO_DESATADO: Habilidad = {
    id: 'skill-mage-unleashed-arcane-power',
    nombre: 'Poder Arcano Desatado',
    descripcion: 'Aumenta tu Daño Mágico en un 100% durante 3 turnos, pero te silencia al finalizar el efecto.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 40,
    esUltimate: true,
    reutilizacionEnTurnos: 12,
    maestria: {
        costeMejora: [6, 7, 8, 9, 11],
        efectosPorNivel: { valor: ['100%', '110%', '120%', '135%', '150%'] },
    },
};


export const MAGE_SKILLS_31_40: Habilidad[] = [
    SINGULARIDAD_ARCANA, AFINIDAD_CON_EL_VACIO,
    SOBRECARGA_ARCANA, RESISTENCIA_ARCANA,
    COMETA_ARCANO, PRESTEZA_MENTAL,
    ESPEJISMO, ALMA_CONGELADA,
    DEVORAR_MAGIA, NUCLEO_IGNEO,
    ALTERAR_TIEMPO, PODER_ARCANO_DESATADO,
];
