/**
 * @fileoverview Grimorio de Glacies.Max (Plus Plus).
 * Contiene la definición de la evolución final del hechizo de hielo.
 */

import type { Habilidad } from '@/lib/types';

export const GLACIES_MAX: Habilidad = {
    id: 'skill-mage-ice-3',
    nombre: 'Glacies.Max',
    descripcion: 'La manifestación definitiva del hechizo Glacies(). Invoca una ventisca personal que inflige un daño considerable y aumenta la duración de la Congelación Profunda.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.4 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'congelacionProfunda', probabilidad: 1.0, duracion: 3 }],
    evolucionDe: 'skill-mage-ice-2',
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [140, 160, 185, 210, 240],
            costeMana: [45, 52, 60, 68, 78],
        },
    },
};
