/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * Define la habilidad pasiva que ahora otorga un Escudo de Batalla al Guerrero.
 * v7.0: Se incrusta directamente la definición del bono.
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
    bono: {
        tipo: 'aumentoHpPorcentual',
        valorPorNivel: [3, 5, 7, 9, 12, 15, 18, 22, 26, 30]
    },
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-colossus-will-pro',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3, 3, 4, 4, 4, 5],
        efectosPorNivel: { valor: [3, 5, 7, 9, 12, 15, 18, 22, 26, 30] },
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
    bono: {
        tipo: 'aumentoHpPorcentual',
        valorPorNivel: [35, 40, 45, 50, 55]
    },
    evolucionDe: 'skill-warrior-colossus-will',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-max',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: [35, 40, 45, 50, 55] },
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
    bono: {
        tipo: 'aumentoHpPorcentual',
        valorPorNivel: [60, 65, 70, 75, 80]
    },
    evolucionDe: 'skill-warrior-colossus-will-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: [60, 65, 70, 75, 80] },
    }
};
