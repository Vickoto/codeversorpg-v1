/**
 * @fileoverview Grimorio de Muro de Fuego.Pro (Plus).
 * Evolución del hechizo AoE de fuego.
 */

import type { Habilidad } from '@/lib/types';

export const MURO_DE_FUEGO_PRO: Habilidad = {
    id: 'skill-mage-fire-aoe-2',
    nombre: 'Muro de Fuego.Pro',
    descripcion: 'Genera una oleada de fuego líquido que baña a todos los enemigos, aumentando el daño y la probabilidad de Quemadura. Puede evolucionar a Muro de Fuego.Max.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'Mago',
    nivelRequerido: 9, 
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.6, duracion: 3 }],
    evolucionDe: 'skill-mage-fire-aoe-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-fire-aoe-3',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { 
            valor: [60, 70, 82, 95, 110],
            costeMana: [40, 46, 53, 61, 70],
        },
    },
};
