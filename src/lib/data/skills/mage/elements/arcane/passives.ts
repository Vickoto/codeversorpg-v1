/**
 * @fileoverview Grimorio de Talentos Arcanos (Pasivos Universales).
 * Contiene pasivas que afectan a toda la escuela de magia.
 */

import type { Habilidad } from '@/lib/types';

export const CONOCIMIENTO_ARCANO_ULTIMATE: Habilidad = {
    id: 'skill-mage-arcane-ultimate-passive-1',
    nombre: 'Conocimiento Arcano',
    descripcion: 'Tu maestría sobre el tejido de la magia es total. Aumenta de forma pasiva y permanente todo tu daño mágico.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 10,
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: ['5%', '7%', '9%', '12%', '15%', '20%'] },
    },
};

export const ALL_ARCANE_PASSIVES = [CONOCIMIENTO_ARCANO_ULTIMATE];
