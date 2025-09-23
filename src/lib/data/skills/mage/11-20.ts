/**
 * @fileOverview Habilidades del Mago para los niveles 11 a 20.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 11 ---
export const RAFAGA_DE_VIENTO: Habilidad = {
    id: 'skill-mage-wind-blast',
    nombre: 'Ráfaga de Viento',
    descripcion: 'Un cono de viento que empuja a los enemigos, con una pequeña probabilidad de reducir su velocidad por 2 turnos.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 11,
    costeMana: 20,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    maestria: {
        nivel: 1,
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
    escalaCon: [{ atributo: 'inteligencia', modificador: 1 }],
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7, 9] },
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
        nivel: 1,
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
        nivel: 1,
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '6%'] },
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
        nivel: 1,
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
        nivel: 1,
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: ['Daño: 20', 'Daño: 30', 'Daño: 40', 'Daño: 55', 'Daño: 70', 'Daño: 90'] },
    },
};


export const MAGE_SKILLS_11_20: Habilidad[] = [
    RAFAGA_DE_VIENTO, CONOCIMIENTO_EXPANSIVO,
    MISIL_MAGICO, PERSPICACIA_ARCANA,
    NOVA_DE_ESCARCHA, FAMILIAR_ARCANO,
];
