/**
 * @fileoverview Pergamino Forjado: El Linaje del Veterano.
 * v6.0: Restaurado a la Ley del Poder Individual, usando 'stats'.
 */

import type { Habilidad } from "@/lib/types";

export const VETERANO_DE_BATALLA: Habilidad = {
    id: 'skill-warrior-battle-veteran',
    nombre: 'Veterano de Batalla()',
    descripcion: 'Tu cuerpo se ha acostumbrado al rigor del combate, aumentando permanentemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 14,
    stats: {
        'constitucion': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    },
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-battle-veteran-pro',
    },
    maestria: {
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4],
        efectosPorNivel: { },
    },
};

export const VETERANO_DE_BATALLA_PRO: Habilidad = {
    id: 'skill-warrior-battle-veteran-pro',
    nombre: 'Veterano de Batalla.Pro',
    descripcion: 'Tu cuerpo es una fortaleza. Aumenta considerablemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 14, 
    evolucionDe: 'skill-warrior-battle-veteran',
    stats: {
        'constitucion': [12, 14, 16, 18, 21]
    },
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-battle-veteran-max',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4],
        efectosPorNivel: { },
    },
};

export const VETERANO_DE_BATALLA_MAX: Habilidad = {
    id: 'skill-warrior-battle-veteran-max',
    nombre: 'Veterano de Batalla.Max',
    descripcion: 'Tu cuerpo es un bastión inexpugnable. Tu Constitución alcanza cotas sobrehumanas.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 24, 
    evolucionDe: 'skill-warrior-battle-veteran-pro',
    stats: {
        'constitucion': [25, 29, 33, 38, 45]
    },
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { },
    },
};
