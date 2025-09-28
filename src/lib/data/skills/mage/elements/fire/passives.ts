/**
 * @fileoverview Grimorio de Talentos de Fuego (Pasivos).
 * Forjado bajo la Ley de la Sinergia Pasiva.
 * Ahora referenciando el Conducto Universal.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_DAÑO_QUEMADURA_PASIVA } from '@/lib/data/skills/shared/passives';

export const ESENCIA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fire-passive-1',
    nombre: 'Esencia de Fuego',
    descripcion: 'Un talento pasivo que profundiza tu comprensión de la combustión. Aumenta permanentemente el daño por turno de todos tus efectos de Quemadura. Se mejora con Puntos de Job.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 1,
    bono: BONO_DAÑO_QUEMADURA_PASIVA,
    maestria: {
        costeMejora: [1, 2, 2, 3, 4],
        efectosPorNivel: { valor: BONO_DAÑO_QUEMADURA_PASIVA.valorPorNivel }, // Para visualización
    },
};

export const ALL_FIRE_PASSIVES = [ESENCIA_DE_FUEGO];
