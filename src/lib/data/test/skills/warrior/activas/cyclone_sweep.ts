/**
 * @fileoverview Grimorio Forjado: Barrido Ciclónico.
 * Contiene la definición de la habilidad AoE del Guerrero.
 * v2.0: Se renombra a 'Barrido Ciclónico()' y se añade la propiedad de evolución.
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
