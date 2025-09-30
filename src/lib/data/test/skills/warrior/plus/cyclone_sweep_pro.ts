/**
 * @fileoverview Grimorio Forjado: Barrido Ciclónico.Pro.
 * Contiene la definición de la evolución de la habilidad AoE del Guerrero.
 */
import type { Habilidad } from '@/lib/types';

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
