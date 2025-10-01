/**
 * @fileoverview Grimorio Forjado: Grito Desafiante.
 * Contiene la definición de la habilidad de provocación del Guerrero.
 */

import type { Habilidad } from "@/lib/types";

export const GRITO_DESAFIANTE: Habilidad = {
    id: 'skill-warrior-challenging-shout',
    nombre: 'Grito Desafiante',
    descripcion: 'Lanzas un grito que obliga al objetivo a atacarte, aumentando tus defensas temporalmente.',
    tipo: 'Buff',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 7,
    reutilizacionEnTurnos: 4,
    efectosSecundarios: [
        { efectoId: 'provocacion', probabilidad: 1.0, duracion: 2 },
        { efectoId: 'bonoDefensa', probabilidad: 1.0, duracion: 2, valorFijo: '10%' }
    ],
    maestria: {
        costeMejora: [2, 2, 3, 4],
        efectosPorNivel: { 
            valor: ['10%', '12%', '15%', '18%', '22%'], // Bono a las defensas
            costeEnergia: [15, 17, 20, 23, 26],
        },
    },
};

// Las evoluciones .Pro y .Max se mantendrán en sus propios archivos cuando se reconstruyan.
export const GRITO_DESAFIANTE_PRO: Habilidad = { id: 'skill-warrior-challenging-shout-pro', nombre: 'Grito Desafiante.Pro', descripcion: 'Placeholder', tipo: 'Buff', objetivo: 'Enemigo', clase: 'Guerrero', nivelRequerido: 17, maestria: { costeMejora: [], efectosPorNivel: {} } };
export const GRITO_DESAFIANTE_MAX: Habilidad = { id: 'skill-warrior-challenging-shout-max', nombre: 'Grito Desafiante.Max', descripcion: 'Placeholder', tipo: 'Buff', objetivo: 'Enemigo', clase: 'Guerrero', nivelRequerido: 27, maestria: { costeMejora: [], efectosPorNivel: {} } };
