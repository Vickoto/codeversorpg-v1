/**
 * @fileoverview Grimorio de Talentos de Hielo (Pasivos).
 * Forjado bajo la Ley de la Sinergia Pasiva y el Conducto Universal.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_DAÑO_MAGICO_PORCENTUAL_PASIVA, BONO_ESCUDO_PASIVO } from '@/lib/data/skills/shared/passives';


export const CONOCIMIENTO_ARCANO: Habilidad = {
    id: 'skill-mage-ice-passive-1',
    nombre: 'Conocimiento Arcano',
    descripcion: 'Refina tu entendimiento del flujo de maná, concediendo un bono porcentual permanente a todo tu daño mágico.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 3,
    bono: BONO_DAÑO_MAGICO_PORCENTUAL_PASIVA,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: BONO_DAÑO_MAGICO_PORCENTUAL_PASIVA.valorPorNivel },
    },
};

export const BARRERA_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-barrier',
    nombre: 'Barrera de Hielo',
    descripcion: 'Te envuelves en una capa de escarcha protectora que absorbe una cantidad fija de daño. El escudo se regenera fuera de combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 7,
    bono: BONO_ESCUDO_PASIVO,
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: BONO_ESCUDO_PASIVO.valorPorNivel },
    },
};

export const ALL_ICE_PASSIVES = [CONOCIMIENTO_ARCANO, BARRERA_DE_HIELO];
