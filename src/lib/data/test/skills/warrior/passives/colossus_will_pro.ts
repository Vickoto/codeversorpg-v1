/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.Pro.
 * Define la evolución de la pasiva de HP del Guerrero.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_HP_MAX_PORCENTUAL_PASIVA_PRO } from '@/lib/data/skills/shared/passives';

export const VOLUNTAD_COLOSO_PRO: Habilidad = {
    id: 'skill-warrior-colossus-will-pro',
    nombre: 'Voluntad del Coloso.Pro',
    descripcion: 'Tu vitalidad es legendaria, aumentando aún más tus Puntos de Vida máximos en un gran porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 19,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA_PRO,
    evolucionDe: 'skill-warrior-colossus-will',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-max',
    },
    maestria: {
        costeMejora: [4, 4, 5, 6],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA_PRO.valorPorNivel },
    },
};
