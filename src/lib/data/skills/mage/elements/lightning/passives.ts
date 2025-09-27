/**
 * @fileoverview Grimorio de Talentos de Rayo (Pasivos).
 * Forjado para la sinergia con la mecánica de Aturdimiento.
 */

import type { Habilidad } from '@/lib/types';

export const MAESTRIA_VOLTAICA: Habilidad = {
    id: 'skill-mage-lightning-passive-1',
    nombre: 'Maestría Voltaica',
    descripcion: 'Aumenta tu afinidad con la energía voltaica, incrementando permanentemente la probabilidad de éxito de tus efectos de Aturdimiento.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 5,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['2%', '4%', '6%', '8%', '11%', '15%'] }, // Bono a la probabilidad de aturdimiento
    },
};

export const ALL_LIGHTNING_PASSIVES = [MAESTRIA_VOLTAICA];
