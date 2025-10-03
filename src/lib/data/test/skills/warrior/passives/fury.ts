/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * v5.0: Se purga la propiedad 'bono' para unificar la lógica de estadísticas.
 */

import type { Habilidad } from '@/lib/types';

export const FURIA_CONTROLADA: Habilidad = {
    id: 'skill-warrior-passive-fury-1',
    nombre: 'Furia Controlada()',
    descripcion: 'Un talento pasivo que canaliza tu ira interior, aumentando permanentemente tu atributo de Fuerza. Evoluciona con la maestría.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 2,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-passive-fury-2',
    },
    maestria: {
        costeMejora: [1, 1, 1, 1, 2, 2, 2, 2, 3], // 9 mejoras para llegar a nivel 10
        efectosPorNivel: { valor: [2, 3, 4, 5, 6, 7, 8, 9, 11, 13] },
    },
};

export const FURIA_CONTROLADA_PRO: Habilidad = {
    id: 'skill-warrior-passive-fury-2',
    nombre: 'Furia Controlada.Pro',
    descripcion: 'Tu control sobre la furia se refina, aumentando tu Fuerza considerablemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 12,
    evolucionDe: 'skill-warrior-passive-fury-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-passive-fury-3',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4],
        efectosPorNivel: { valor: [15, 17, 20, 23, 26] },
    },
};

export const FURIA_CONTROLADA_MAX: Habilidad = {
    id: 'skill-warrior-passive-fury-3',
    nombre: 'Furia Controlada.Max',
    descripcion: 'Tu furia es una tormenta perfecta que te convierte en una fuerza de la naturaleza. Tu Fuerza aumenta a niveles legendarios.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 22,
    evolucionDe: 'skill-warrior-passive-fury-2',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: [30, 35, 40, 45, 50] },
    },
};
