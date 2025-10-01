/**
 * @fileoverview Grimorio Forjado: Baluarte Arcano (Ultimate Pasiva).
 * Contiene la definición de la habilidad pasiva de Defensa Mágica del Guerrero.
 * v5.0: Se corrige el 'bono.tipo' para que coincida con el motor de estadísticas.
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
        valorPorNivel: [8, 12, 16, 20, 24, 28, 32, 37, 42, 50],
    },
    maestria: {
        costeMejora: [5, 6, 6, 7, 7, 8, 8, 9, 10], // 9 valores para 10 niveles
        efectosPorNivel: { valor: [8, 12, 16, 20, 24, 28, 32, 37, 42, 50] }, // 10 valores
    },
};
