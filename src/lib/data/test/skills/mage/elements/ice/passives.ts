/**
 * @fileoverview Grimorio de Talentos de Hielo (Pasivos).
 * Forjado bajo la Ley de la Sinergia y el Conducto Universal.
 * v2.0: Se incrusta directamente la definición del bono.
 */

import type { Habilidad } from '@/lib/types';

export const CONOCIMIENTO_ARCANO: Habilidad = {
    id: 'skill-mage-ice-passive-1',
    nombre: 'Conocimiento Arcano',
    descripcion: 'Refina tu entendimiento del flujo de maná, concediendo un bono porcentual permanente a todo tu daño mágico.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 3,
    bono: {
        tipo: 'bonoDañoMagicoPorcentual',
        valorPorNivel: [2, 3, 4, 5, 7, 9, 11, 13, 15, 18]
    },
    maestria: {
        costeMejora: [2, 2, 3, 3, 4, 4, 5, 5, 6],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7, 9, 11, 13, 15, 18] },
    },
};

export const BARRERA_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-barrier',
    nombre: 'Barrera de Hielo',
    descripcion: 'Te envuelves en una capa de escarcha protectora que absorbe una cantidad fija de daño. El escudo se regenera fuera de combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 7,
    bono: {
        tipo: 'escudo',
        valorPorNivel: [50, 75, 105, 140, 180, 225, 275, 330, 390, 450]
    },
    maestria: {
        costeMejora: [2, 3, 3, 4, 5, 5, 6, 6, 7],
        efectosPorNivel: { valor: [50, 75, 105, 140, 180, 225, 275, 330, 390, 450] },
    },
};

export const ALL_ICE_PASSIVES = [CONOCIMIENTO_ARCANO, BARRERA_DE_HIELO];
