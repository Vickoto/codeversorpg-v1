/**
 * @fileoverview Grimorio Forjado: Barrido Ciclónico.Max.
 * Evolución final de la habilidad AoE del Guerrero.
 */
import type { Habilidad } from '@/lib/types';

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
