/**
 * @fileoverview Grimorio Forjado: Baluarte Arcano (Ultimate Pasiva).
 * Contiene la definición de la habilidad pasiva de Defensa Mágica del Guerrero.
 * v3.0: Se refunda para otorgar un bono porcentual a la Defensa Mágica, alineándose
 * con la nueva ley de simetría defensiva.
 */

import type { Habilidad } from '@/lib/types';

export const BALUARTE_ARCANO: Habilidad = {
    id: 'skill-warrior-ultimate-arcane-bulwark',
    nombre: 'Baluarte Arcano',
    descripcion: 'Tu voluntad es un escudo contra la magia. Aumenta permanentemente tu Defensa Mágica en un porcentaje.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 20,
    bono: {
        tipo: 'aumentoDefensaMagicaPorcentual',
        valorPorNivel: [10, 15, 20, 25, 30],
    },
    maestria: {
        costeMejora: [6, 7, 8, 9, 11],
        efectosPorNivel: { valor: [10, 15, 20, 25, 30] },
    },
};
