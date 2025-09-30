/**
 * @fileoverview Grimorio Forjado: Baluarte Arcano (Ultimate Pasiva).
 * Contiene la definición de la habilidad pasiva de Defensa Mágica del Guerrero.
 * v2.0: Ahora otorga un bono porcentual.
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
        tipo: 'defensaMagica', // Esto aumentará la estadística base, lo que puede ser más potente
        valorPorNivel: ['3%', '5%', '7%', '10%', '15%'],
    },
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['3%', '5%', '7%', '10%', '15%'] },
    },
};
