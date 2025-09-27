/**
 * @fileoverview Grimorio de Talentos de Hielo (Pasivos).
 * Forjado bajo la Ley de la Sinergia Pasiva. AHORA INCLUYE BARRERA DE HIELO.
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
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '7%', '9%'] },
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
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [50, 75, 105, 140, 180, 225] }, // Valor base del escudo
    },
};

export const ALL_ICE_PASSIVES = [CONOCIMIENTO_ARCANO, BARRERA_DE_HIELO];