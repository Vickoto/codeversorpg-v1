/**
 * @fileoverview Grimorio de Talentos de Fuego (Pasivos).
 * v3.0: Se purga la propiedad 'bono' para unificar la lógica de estadísticas.
 */

import type { Habilidad } from '@/lib/types';

export const ESENCIA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fire-passive-1',
    nombre: 'Esencia de Fuego',
    descripcion: 'Un talento pasivo que profundiza tu comprensión de la combustión. Aumenta permanentemente el daño por turno de todos tus efectos de Quemadura. Se mejora con Puntos de Job.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 1,
    maestria: {
        costeMejora: [1, 2, 2, 3, 4, 4, 5, 5, 6],
        efectosPorNivel: { valor: [5, 8, 11, 15, 20, 26, 33, 41, 50, 60] },
    },
};

export const ALL_FIRE_PASSIVES = [ESENCIA_DE_FUEGO];
