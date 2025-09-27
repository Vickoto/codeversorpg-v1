/**
 * @fileoverview Grimorio de Talentos de Viento (Pasivos).
 */

import type { Habilidad } from '@/lib/types';

export const CORRIENTE_ASCENDENTE: Habilidad = {
    id: 'skill-mage-wind-passive-1',
    nombre: 'Corriente Ascendente',
    descripcion: 'Manipulas las corrientes de aire a tu alrededor, aumentando permanentemente tu Evasión.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 7,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '7%', '9%'] },
    },
};

export const ALL_WIND_PASSIVES = [CORRIENTE_ASCENDENTE];
