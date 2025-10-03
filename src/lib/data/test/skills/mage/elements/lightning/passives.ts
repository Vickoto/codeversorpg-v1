/**
 * @fileoverview Grimorio de Talentos de Rayo (Pasivos).
 * Forjado para la sinergia con la mecánica de Aturdimiento y el Conducto Universal.
 * v2.0: Se incrusta directamente la definición del bono.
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
    bono: {
        tipo: 'probAturdimientoBono',
        valorPorNivel: [2, 3, 4, 5, 6, 7, 8, 10, 12, 15]
    },
    maestria: {
        costeMejora: [2, 2, 3, 3, 4, 4, 5, 5, 6],
        efectosPorNivel: { valor: [2, 3, 4, 5, 6, 7, 8, 10, 12, 15] }, 
    },
};

export const ALL_LIGHTNING_PASSIVES = [MAESTRIA_VOLTAICA];
