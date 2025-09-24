/**
 * @fileOverview Habilidades del Mago para los niveles 11 a 20.
 * RE-FORJADO: Se han purgado las propiedades `escalaCon` de las pasivas y se ha
 * alineado `Tormenta Eléctrica` con la "Ley de la Esencia Manifiesta".
 * AHORA: Se implementa la lógica de probabilidad en Prisión de Hielo y se
 * corrige Presencia Gélida para que su efecto sea permanente durante el combate.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 11 ---
export const RAFAGA_DE_VIENTO: Habilidad = {
    id: 'skill-mage-wind-blast',
    nombre: 'Ráfaga de Viento',
    descripcion: 'Un cono de viento que inflige daño mágico a todos los enemigos.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 11,
    costeMana: 20,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [40, 50, 60, 70, 85, 100] },
    },
};

export const CONOCIMIENTO_EXPANSIVO: Habilidad = {
    id: 'skill-mage-expansive-knowledge',
    nombre: 'Conocimiento Expansivo',
    descripcion: 'Aumenta permanentemente la Inteligencia base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 11,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7, 9] },
    },
};

// --- Habilidades de Nivel de Job 13 ---
export const CONDUCTIVIDAD: Habilidad = {
    id: 'skill-mage-conductivity',
    nombre: 'Conductividad',
    descripcion: 'Aplica un debuff a todos los enemigos, aumentando el daño de Rayo que reciben durante 3 turnos.',
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 13,
    costeMana: 18,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['+10%', '+12%', '+15%', '+18%', '+22%', '+25%'] },
    },
};

export const PRESENCIA_GELIDA: Habilidad = {
    id: 'skill-mage-chilling-presence',
    nombre: 'Presencia Gélida',
    descripcion: 'Pasivamente, los enemigos que te atacan cuerpo a cuerpo tienen una probabilidad del 35% de ver reducida su Agilidad en 15% hasta el final del combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 13,
    efectosSecundarios: [{
        tipo: 'Debuff',
        efectoId: 'ralentizar', // Un ID genérico para la reducción de Agilidad
        probabilidad: 0.35,
        duracion: -1, // Dura hasta el final del combate
        valorFijo: -15, // Porcentaje de reducción
    }],
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['15%', '18%', '21%', '25%', '30%', '35%'] },
    },
};


// --- Habilidades de Nivel de Job 15 ---
export const MISIL_MAGICO: Habilidad = {
    id: 'skill-mage-magic-missile',
    nombre: 'Misil Mágico',
    descripcion: 'Lanza tres proyectiles de energía pura que nunca fallan. El daño de cada misil se calcula por separado.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 15,
    costeMana: 25,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.7 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [25, 30, 35, 40, 45, 55] }, // Daño por misil
    },
};

export const PERSPICACIA_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-insight',
    nombre: 'Perspicacia Arcana',
    descripcion: 'Aumenta pasivamente la probabilidad de golpe crítico de los hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 15,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '6%'] },
    },
};

// --- Habilidades de Nivel de Job 17 ---
export const TORMENTA_ELECTRICA: Habilidad = {
    id: 'skill-mage-thunderstorm',
    nombre: 'Tormenta Eléctrica',
    descripcion: 'Invoca una tormenta sobre un enemigo, infligiendo daño de Rayo y teniendo la posibilidad de aplicar Electrocución.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 17,
    costeMana: 28,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.4 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'electrocucion', probabilidad: 0.3, duracion: 3 }],
    maestria: {
        costeMejora: [3, 3, 4, 5, 5],
        efectosPorNivel: { valor: [60, 75, 90, 110, 130, 150] },
    },
};

export const ENFOQUE_CRITICO: Habilidad = {
    id: 'skill-mage-critical-focus',
    nombre: 'Enfoque Crítico',
    descripcion: 'Aumenta pasivamente el daño de tus golpes críticos con hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 17,
    maestria: {
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['+5%', '+7%', '+9%', '+12%', '+15%', '+20%'] },
    },
};


// --- Habilidades de Nivel de Job 19 ---
export const PRISION_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-prison',
    nombre: 'Prisión de Hielo',
    descripcion: 'Encierra a un enemigo, aturdiéndolo 1 turno y aplicando Congelación Profunda. Cada nivel aumenta la probabilidad de que el aturdimiento dure 2 turnos.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 19,
    costeMana: 22,
    efectosSecundarios: [
        { tipo: 'Debuff', efectoId: 'aturdir', probabilidad: 1, duracion: 1 },
        { tipo: 'DoT', efectoId: 'congelacionProfunda', probabilidad: 1, duracion: 3 }
    ],
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: ['5%', '10%', '15%', '22%', '30%', '40%'] },
    },
};

export const BARRERA_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-barrier',
    nombre: 'Barrera de Hielo',
    descripcion: 'Pasivamente, comienzas cada combate con un escudo que absorbe una cantidad de daño basado en el nivel de esta habilidad.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 19,
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [50, 75, 100, 130, 165, 200] }, // Cantidad de escudo
    },
};


// --- Habilidades de Nivel de Job 20 (Ultimate) ---
export const NOVA_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frost-nova',
    nombre: 'Nova de Escarcha',
    descripcion: 'Una explosión de hielo que daña y congela a todos los enemigos a tu alrededor por 1 turno.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 7,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.8 }],
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: [180, 220, 260, 300, 350, 400] },
    },
};

export const FAMILIAR_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-familiar',
    nombre: 'Familiar Arcano',
    descripcion: 'Invoca un familiar que ataca a un enemigo aleatorio cada turno, infligiendo un pequeño daño mágico.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 10,
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: ['Daño: 20', 'Daño: 30', 'Daño: 40', 'Daño: 55', 'Daño: 70', 'Daño: 90'] },
    },
};


export const MAGE_SKILLS_11_20: Habilidad[] = [
    RAFAGA_DE_VIENTO, CONOCIMIENTO_EXPANSIVO,
    CONDUCTIVIDAD, PRESENCIA_GELIDA,
    MISIL_MAGICO, PERSPICACIA_ARCANA,
    TORMENTA_ELECTRICA, ENFOQUE_CRITICO,
    PRISION_DE_HIELO, BARRERA_DE_HIELO,
    NOVA_DE_ESCARCHA, FAMILIAR_ARCANO,
];
