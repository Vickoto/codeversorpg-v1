/**
 * @fileoverview Pergamino de Voluntad del Coloso.
 * Contiene la definición de la nueva habilidad pasiva del Guerrero que aumenta
 * su HP máximo, y su linaje evolutivo.
 * v2.0: Se ajusta la curva de maestría a 10 niveles.
 */

import type { Habilidad } from "@/lib/types";
import { BONO_HP_MAX_PORCENTUAL_PASIVA, BONO_HP_MAX_PORCENTUAL_PASIVA_PRO, BONO_HP_MAX_PORCENTUAL_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const VOLUNTAD_COLOSO: Habilidad = {
    id: 'skill-warrior-passive-colossus-will-1',
    nombre: 'Voluntad del Coloso()',
    descripcion: 'Tu espíritu de lucha fortalece tu cuerpo, aumentando permanentemente tus Puntos de Vida máximos en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 9,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-passive-colossus-will-2',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA.valorPorNivel },
    },
};

export const VOLUNTAD_COLOSO_PRO: Habilidad = {
    id: 'skill-warrior-passive-colossus-will-2',
    nombre: 'Voluntad del Coloso.Pro',
    descripcion: 'Tu voluntad se convierte en una muralla de carne y hueso, aumentando aún más tus Puntos de Vida máximos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 18,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA_PRO,
    evolucionDe: 'skill-warrior-passive-colossus-will-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-passive-colossus-will-3',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA_PRO.valorPorNivel },
    },
};

export const VOLUNTAD_COLOSO_MAX: Habilidad = {
    id: 'skill-warrior-passive-colossus-will-3',
    nombre: 'Voluntad del Coloso.Max',
    descripcion: 'Eres la encarnación de la montaña inamovible. Tus Puntos de Vida alcanzan cotas legendarias.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 28,
    bono: BONO_HP_MAX_PORCENTUAL_PASIVA_MAX,
    evolucionDe: 'skill-warrior-passive-colossus-will-2',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_HP_MAX_PORCENTUAL_PASIVA_MAX.valorPorNivel },
    },
};
