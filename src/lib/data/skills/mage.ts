/**
 * @fileOverview Define las habilidades para la clase "Mago".
 */

import type { Habilidad } from '@/lib/types';

// --- HABILIDADES ACTIVAS ---

export const BOLA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fireball',
    nombre: 'Bola de Fuego',
    descripcion: 'Un orbe de fuego que inflige alto daño instantáneo.',
    costeMana: 15,
    tipo: 'Daño Mágico',
    valor: 45, // Alto daño base
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 2,
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: { valor: [45, 55, 68, 82, 100] }
    }
};

export const RAYO_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frostbolt',
    nombre: 'Rayo de Escarcha',
    descripcion: 'Un proyectil de hielo que inflige daño y puede ralentizar al enemigo.',
    costeMana: 8,
    tipo: 'Daño Mágico',
    valor: 20, // Daño moderado
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 4,
    maestria: {
        nivel: 1,
        costeMejora: [1, 1, 2, 2],
        efectosPorNivel: { valor: [20, 25, 30, 35, 42] }
    }
};

export const MURO_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-wall',
    nombre: 'Muro de Hielo',
    descripcion: 'Aumenta la defensa mágica de todo el grupo durante 2 turnos.',
    costeMana: 12,
    tipo: 'Buff',
    valor: 20, // 20% de aumento
    objetivo: 'Todos los Aliados',
    clase: 'mage',
    nivelRequerido: 8,
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: { valor: [20, 25, 30, 35, 40] }
    }
};

export const DESCARGA_ELECTRICA: Habilidad = {
    id: 'skill-mage-lightning-bolt',
    nombre: 'Descarga Eléctrica',
    descripcion: 'Un rápido rayo que golpea a un enemigo aleatorio.',
    costeMana: 10,
    tipo: 'Daño Mágico',
    valor: 35,
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 12,
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3],
        efectosPorNivel: { valor: [35, 42, 50, 60, 70] }
    }
};

export const INVISIBILIDAD: Habilidad = {
    id: 'skill-mage-invisibility',
    nombre: 'Invisibilidad',
    descripcion: 'Te vuelves invisible, evitando ser el objetivo del próximo ataque.',
    costeMana: 20,
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 14,
    valor: 1,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 0, 0],
        efectosPorNivel: { valor: [1, 2] }
    }
};

export const NOVA_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frost-nova',
    nombre: 'Nova de Escarcha',
    descripcion: 'Una explosión de hielo que daña y congela a todos los enemigos cercanos.',
    costeMana: 25,
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 18,
    valor: 30,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 4, 4],
        efectosPorNivel: { valor: [30, 38, 48, 60, 75] }
    }
};

export const DRENAR_MANA: Habilidad = {
    id: 'skill-mage-mana-drain',
    nombre: 'Drenar Maná',
    descripcion: 'Roba una cantidad del maná del enemigo y la añade a la tuya.',
    costeMana: 5,
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 20,
    valor: 20,
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { valor: [20, 25, 30, 35, 40] }
    }
};

// --- HABILIDAD ULTIMATE ---

export const LLUVIA_DE_METEOROS: Habilidad = {
    id: 'skill-mage-meteor-shower',
    nombre: 'Lluvia de Meteoros',
    descripcion: 'Invoca una devastadora lluvia de meteoritos que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    reutilizacionEnTurnos: 5,
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 10,
    valor: 120, // Daño masivo
    maestria: {
        nivel: 1,
        costeMejora: [3, 4, 0, 0],
        efectosPorNivel: { valor: [120, 150, 180] }
    }
};

// --- HABILIDADES PASIVAS ---

export const ENFOQUE_ARCANO: Habilidad = {
    id: 'skill-mage-passive-arcane-focus',
    nombre: 'Enfoque Arcano',
    descripcion: 'Aumenta tu Ataque Mágico base permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 2,
    valor: 10,
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: { valor: [10, 15, 22, 30, 40] }
    }
};

export const RESERVA_DE_MANA: Habilidad = {
    id: 'skill-mage-passive-mana-reserve',
    nombre: 'Reserva de Maná',
    descripcion: 'Aumenta tu Maná máximo permanentemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 4,
    valor: 10, // 10%
    maestria: {
        nivel: 1,
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: { valor: [10, 15, 20, 25, 30] }
    }
};

export const CONOCIMIENTO_CRITICO: Habilidad = {
    id: 'skill-mage-passive-critical-knowledge',
    nombre: 'Conocimiento Crítico',
    descripcion: 'Aumenta tu probabilidad de golpe crítico con hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 8,
    valor: 5, // 5%
    maestria: {
        nivel: 1,
        costeMejora: [2, 2, 3, 3],
        efectosPorNivel: { valor: [5, 7, 9, 12, 15] }
    }
};

export const ESCUDO_DE_MANA: Habilidad = {
    id: 'skill-mage-passive-mana-shield',
    nombre: 'Escudo de Maná',
    descripcion: 'Un porcentaje del daño recibido se deduce de tu Maná en lugar de tu HP.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 12,
    valor: 10, // 10%
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { valor: [10, 12, 15, 18, 20] }
    }
};

export const CANALIZACION_RAPIDA: Habilidad = {
    id: 'skill-mage-passive-rapid-channeling',
    nombre: 'Canalización Rápida',
    descripcion: 'Reduce el coste de maná de todos los hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 14,
    valor: 5, // 5%
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { valor: [5, 7, 9, 12, 15] }
    }
};

export const PRESENCIA_ARCANA: Habilidad = {
    id: 'skill-mage-passive-arcane-presence',
    nombre: 'Presencia Arcana',
    descripcion: 'Reduce la resistencia mágica de los enemigos cercanos.',
    tipo: 'Pasiva',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 18,
    valor: 5, // 5%
    maestria: {
        nivel: 1,
        costeMejora: [2, 3, 4, 4],
        efectosPorNivel: { valor: [5, 6, 7, 8, 10] }
    }
};

export const REGENERACION_DE_MANA: Habilidad = {
    id: 'skill-mage-passive-mana-regeneration',
    nombre: 'Regeneración de Maná',
    descripcion: 'Regenera una pequeña cantidad de maná en cada turno.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 20,
    valor: 3, // 3%
    maestria: {
        nivel: 1,
        costeMejora: [3, 3, 4, 5],
        efectosPorNivel: { valor: [3, 4, 5, 6, 7] }
    }
};

// --- PARES DE ELECCIÓN ---

export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    2: [BOLA_DE_FUEGO, ENFOQUE_ARCANO],
    4: [RAYO_DE_ESCARCHA, RESERVA_DE_MANA],
    8: [MURO_DE_HIELO, CONOCIMIENTO_CRITICO],
    12: [DESCARGA_ELECTRICA, ESCUDO_DE_MANA],
    14: [INVISIBILIDAD, CANALIZACION_RAPIDA],
    18: [NOVA_DE_ESCARCHA, PRESENCIA_ARCANA],
    20: [DRENAR_MANA, REGENERACION_DE_MANA],
};


export const ALL_MAGE_SKILLS = [
    BOLA_DE_FUEGO, RAYO_DE_ESCARCHA, MURO_DE_HIELO, DESCARGA_ELECTRICA, INVISIBILIDAD, NOVA_DE_ESCARCHA, DRENAR_MANA, LLUVIA_DE_METEOROS,
    ENFOQUE_ARCANO, RESERVA_DE_MANA, CONOCIMIENTO_CRITICO, ESCUDO_DE_MANA, CANALIZACION_RAPIDA, PRESENCIA_ARCANA, REGENERACION_DE_MANA
];
