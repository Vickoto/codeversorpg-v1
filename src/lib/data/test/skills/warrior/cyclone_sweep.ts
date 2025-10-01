/**
 * @fileoverview Grimorio Forjado: Linaje de Barrido Ciclónico.
 * Contiene todas las evoluciones de la habilidad AoE del Guerrero.
 */
import type { Habilidad } from '@/lib/types';

export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-1',
    nombre: 'Barrido Ciclónico()',
    descripcion: 'Un ataque giratorio que consume energía para golpear a todos los enemigos adyacentes.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-cyclone-sweep-2',
    },
    maestria: {
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { 
            valor: [30, 40, 50, 60, 75],
            costeEnergia: [18, 20, 22, 24, 27],
        },
    },
};

export const BARRIDO_CICLONICO_PRO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-2',
    nombre: 'Barrido Ciclónico.Pro',
    descripcion: 'Un ataque giratorio mejorado que desata una ráfaga de acero contra todos los enemigos cercanos.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 15,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    evolucionDe: 'skill-warrior-cyclone-sweep-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-cyclone-sweep-3',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { 
            valor: [80, 95, 110, 130, 150],
            costeEnergia: [30, 34, 38, 43, 48],
        },
    },
};

export const BARRIDO_CICLONICO_MAX: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-3',
    nombre: 'Barrido Ciclónico.Max',
    descripcion: 'Te conviertes en un huracán de acero, infligiendo un daño devastador a todos los enemigos a tu alrededor.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 25,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.1 }],
    evolucionDe: 'skill-warrior-cyclone-sweep-2',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { 
            valor: [160, 180, 200, 225, 250],
            costeEnergia: [50, 56, 62, 70, 78],
        },
    },
};
