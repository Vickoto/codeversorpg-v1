/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.Max.
 * Define la evolución final de la pasiva de HP del Guerrero.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_HP_MAX_PORCENTUAL_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const VOLUNTAD_COLOSO_MAX: Habilidad = {
    id: 'skill-warrior-colossus-will-max',
    nombre: 'Voluntad del Coloso.Max',
    descripcion: 'Tu fuerza vital es la de un titán, otorgando un aumento masivo a tus Puntos de Vida máximos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 29,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA_MAX,
    evolucionDe: 'skill-warrior-colossus-will-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA_MAX.valorPorNivel },
    },
};
