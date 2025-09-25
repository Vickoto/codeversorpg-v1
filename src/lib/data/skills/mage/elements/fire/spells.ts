/**
 * @fileoverview Grimorio de Hechizos de Fuego (Activos).
 * Forjado bajo la Ley de la Maestría por Práctica.
 */

import type { Habilidad } from '@/lib/types';

export const PIRO: Habilidad = {
    id: 'skill-mage-fire-1',
    nombre: 'Piro',
    descripcion: 'Un hechizo de fuego fundamental. Lanza una esfera ígnea que inflige daño y tiene probabilidad de aplicar Quemadura. Con la práctica constante, este hechizo puede evolucionar a formas más devastadoras como Piro+ y Piro++. ',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    costeMana: 10,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.3, duracion: 3 }],
    maestria: {
        costeMejora: [1, 1, 2, 2, 3], // Coste en PJ para mejorar
        efectosPorNivel: { valor: [30, 38, 47, 58, 70, 85] },
    },
};

export const ALL_FIRE_SPELLS = [PIRO];
