/**
 * @fileoverview Grimorio Forjado: Baluarte Arcano (Ultimate Pasiva).
 * Contiene la definición de la habilidad pasiva de Defensa Mágica del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const BALUARTE_ARCANO: Habilidad = {
    id: 'skill-warrior-ultimate-arcane-bulwark',
    nombre: 'Baluarte Arcano',
    descripcion: 'Tu voluntad es un escudo contra la magia. Aumenta permanentemente tu Defensa Mágica.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 20,
    bono: {
        tipo: 'defensaMagica',
        valorPorNivel: [15, 20, 25, 30, 35],
    },
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: [15, 20, 25, 30, 35] },
    },
};
