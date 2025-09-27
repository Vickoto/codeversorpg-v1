/**
 * @fileoverview Grimorio de Talentos de Viento (Pasivos).
 * La pasiva 'Corriente Ascendente' ha sido purgada por orden del Arquitecto.
 * Se ha considerado que una habilidad de evasión no encaja con la identidad
 * de la clase Mago. AHORA INCLUYE FILO DEL TIFÓN.
 */

import type { Habilidad } from '@/lib/types';

export const FILO_DEL_TIFON: Habilidad = {
    id: 'skill-mage-wind-passive-1',
    nombre: 'Filo del Tifón',
    descripcion: 'Afilas tus vientos hasta que pueden cortar la misma estructura del código. Aumenta permanentemente el daño por turno de tu Cuchilla de Viento.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Mago',
    nivelRequerido: 9,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [4, 7, 10, 14, 19, 25] }, // Aumento al daño base del DoT
    },
};

export const ALL_WIND_PASSIVES: Habilidad[] = [FILO_DEL_TIFON];
