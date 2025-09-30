/**
 * @fileoverview Pergamino de Grito Desafiante.
 * Contiene la definición de la nueva habilidad de provocación (Taunt) del Guerrero y su linaje evolutivo.
 * v2.0: Se ajusta el tipo de habilidad a 'Debuff' para mayor coherencia.
 */

import type { Habilidad } from "@/lib/types";

// --- Habilidad Base ---
export const GRITO_DESAFIANTE: Habilidad = {
    id: 'skill-warrior-challenging-shout',
    nombre: 'Grito Desafiante()',
    descripcion: 'Lanzas un grito de guerra que provoca a un enemigo, forzándolo a atacarte. El torrente de adrenalina aumenta tu Defensa Física y Mágica por 2 turnos.',
    tipo: 'Debuff', // La acción principal es sobre el enemigo
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 7,
    costeEnergia: 15,
    efectosSecundarios: [
        { tipo: 'Debuff', efectoId: 'provocacion', probabilidad: 1.0, duracion: 2 },
        { tipo: 'Buff', efectoId: 'mejoraDefensas', probabilidad: 1.0, duracion: 2, valorFijo: '+15%' }
    ],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-challenging-shout-pro',
    },
    maestria: {
        costeMejora: [1, 1, 2, 2],
        efectosPorNivel: { 
            valor: [], // El efecto es el buff
            costeEnergia: [15, 14, 13, 12, 10],
            valorEfectoSecundario: ['+15%', '+18%', '+21%', '+24%', '+28%'] // Mejora del buff de defensa
        },
    },
};

// --- Evolución Pro ---
export const GRITO_DESAFIANTE_PRO: Habilidad = {
    id: 'skill-warrior-challenging-shout-pro',
    nombre: 'Grito Desafiante.Pro',
    descripcion: 'Tu grito resuena con más poder, obligando a un enemigo a centrarse en ti mientras tus defensas aumentan considerablemente. Puede evolucionar a .Max.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 7, 
    costeEnergia: 20,
    efectosSecundarios: [
        { tipo: 'Debuff', efectoId: 'provocacion', probabilidad: 1.0, duracion: 2 },
        { tipo: 'Buff', efectoId: 'mejoraDefensas', probabilidad: 1.0, duracion: 2, valorFijo: '+30%' }
    ],
    evolucionDe: 'skill-warrior-challenging-shout',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-challenging-shout-max',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3],
        efectosPorNivel: { 
             valor: [],
            costeEnergia: [20, 18, 16, 14, 12],
            valorEfectoSecundario: ['+30%', '+34%', '+38%', '+42%', '+50%']
        },
    },
};

// --- Evolución Max ---
export const GRITO_DESAFIANTE_MAX: Habilidad = {
    id: 'skill-warrior-challenging-shout-max',
    nombre: 'Grito Desafiante.Max',
    descripcion: 'Tu voz es la de un coloso. Desafías a todos los enemigos en el campo de batalla, forzándolos a enfrentarse a tu poder mientras te conviertes en una fortaleza inexpugnable.',
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos', // ¡Ahora es AoE!
    clase: 'Guerrero',
    nivelRequerido: 7,
    costeEnergia: 30,
    efectosSecundarios: [
        { tipo: 'Debuff', efectoId: 'provocacion', probabilidad: 1.0, duracion: 2 },
        { tipo: 'Buff', efectoId: 'mejoraDefensas', probabilidad: 1.0, duracion: 3, valorFijo: '+50%' } // Dura un turno más
    ],
    evolucionDe: 'skill-warrior-challenging-shout-pro',
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { 
            valor: [],
            costeEnergia: [30, 28, 25, 22, 20],
            valorEfectoSecundario: ['+50%', '+55%', '+60%', '+65%', '+75%']
        },
    },
};
