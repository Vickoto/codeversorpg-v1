/**
 * @fileoverview Grimorio de Muro de Fuego.Max (Plus Plus).
 * Evolución final del hechizo AoE de fuego.
 */

import type { Habilidad } from '@/lib/types';

export const MURO_DE_FUEGO_MAX: Habilidad = {
    id: 'skill-mage-fire-aoe-3',
    nombre: 'Muro de Fuego.Max',
    descripcion: 'Desata una Tormenta de Fuego infernal que calcina a todos los enemigos en el campo, garantizando la aplicación de Quemadura.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'Mago',
    nivelRequerido: 9,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.3 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 1.0, duracion: 3 }],
    evolucionDe: 'skill-mage-fire-aoe-2',
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [120, 140, 165, 190, 220],
            costeMana: [65, 75, 87, 100, 115],
        },
    },
};
