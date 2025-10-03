/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * v9.0: Restaurado a la Ley del Poder Individual, usando 'stats' para los porcentajes.
 */
import type { Habilidad } from '@/lib/types';

export const VOLUNTAD_COLOSO: Habilidad = {
    id: 'skill-warrior-colossus-will',
    nombre: 'Voluntad del Coloso()',
    descripcion: 'Tu vitalidad rivaliza con la de los gigantes, aumentando tus Puntos de Vida máximos en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 9,
    stats: {
        'aumentoHpPorcentual': [3, 5, 7, 9, 12, 15, 18, 22, 26, 30]
    },
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-colossus-will-pro',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3, 3, 4, 4, 4, 5],
        efectosPorNivel: { },
    },
};

export const VOLUNTAD_COLOSO_PRO: Habilidad = { 
    id: 'skill-warrior-colossus-will-pro', 
    nombre: 'Voluntad del Coloso.Pro', 
    descripcion: 'Tu voluntad es legendaria, aumentando aún más tus Puntos de Vida máximos.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 19,
    evolucionDe: 'skill-warrior-colossus-will',
    stats: {
        'aumentoHpPorcentual': [35, 40, 45, 50, 55]
    },
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-max',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { },
    }
};
export const VOLUNTAD_COLOSO_MAX: Habilidad = { 
    id: 'skill-warrior-colossus-will-max', 
    nombre: 'Voluntad del Coloso.Max', 
    descripcion: 'Tu voluntad es la de un titán. Tu vitalidad es colosal.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 29,
    evolucionDe: 'skill-warrior-colossus-will-pro',
    stats: {
        'aumentoHpPorcentual': [60, 65, 70, 75, 80]
    },
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { },
    }
};
