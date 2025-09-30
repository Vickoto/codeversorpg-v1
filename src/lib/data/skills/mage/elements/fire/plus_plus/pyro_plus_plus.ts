/**
 * @fileoverview Grimorio de Ignis.Max (Plus Plus).
 * Contiene la definición de la evolución final del hechizo de fuego.
 */

import type { Habilidad } from '@/lib/types';

export const IGNIS_MAX: Habilidad = {
    id: 'skill-mage-fire-3',
    nombre: 'Ignis.Max',
    descripcion: 'La manifestación definitiva del hechizo Ignis(). Un sol en miniatura que incinera a tus enemigos.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.6 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.5, duracion: 4 }],
    evolucionDe: 'skill-mage-fire-2',
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { 
            valor: [150, 170, 190, 215, 250],
            costeMana: [30, 35, 41, 48, 55],
        },
    },
};
