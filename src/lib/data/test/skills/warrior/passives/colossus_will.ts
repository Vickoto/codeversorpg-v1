/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * Define la habilidad pasiva que aumenta el HP del Guerrero.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_HP_MAX_PORCENTUAL_PASIVA } from '@/lib/data/skills/shared/passives';

export const VOLUNTAD_COLOSO: Habilidad = {
    id: 'skill-warrior-colossus-will',
    nombre: 'Voluntad del Coloso()',
    descripcion: 'Tu vitalidad rivaliza con la de los gigantes, aumentando tus Puntos de Vida máximos en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 9,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-pro',
    },
    maestria: {
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA.valorPorNivel },
    },
};

// Placeholders for evolutions
export const VOLUNTAD_COLOSO_PRO: Habilidad = { id: 'skill-warrior-colossus-will-pro', nombre: 'Voluntad del Coloso.Pro', descripcion: 'Placeholder', tipo: 'Pasiva', objetivo: 'Propio', clase: 'Guerrero', nivelRequerido: 19 };
export const VOLUNTAD_COLOSO_MAX: Habilidad = { id: 'skill-warrior-colossus-will-max', nombre: 'Voluntad del Coloso.Max', descripcion: 'Placeholder', tipo: 'Pasiva', objetivo: 'Propio', clase: 'Guerrero', nivelRequerido: 29 };
