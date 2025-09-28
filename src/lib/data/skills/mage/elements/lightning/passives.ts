/**
 * @fileoverview Grimorio de Talentos de Rayo (Pasivos).
 * Forjado para la sinergia con la mecánica de Aturdimiento y el Conducto Universal.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_PROB_ATURDIMIENTO } from '@/lib/data/skills/shared/passives';


export const MAESTRIA_VOLTAICA: Habilidad = {
    id: 'skill-mage-lightning-passive-1',
    nombre: 'Maestría Voltaica',
    descripcion: 'Aumenta tu afinidad con la energía voltaica, incrementando permanentemente la probabilidad de éxito de tus efectos de Aturdimiento.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 5,
    bono: BONO_PROB_ATURDIMIENTO,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: BONO_PROB_ATURDIMIENTO.valorPorNivel }, 
    },
};

export const ALL_LIGHTNING_PASSIVES = [MAESTRIA_VOLTAICA];
