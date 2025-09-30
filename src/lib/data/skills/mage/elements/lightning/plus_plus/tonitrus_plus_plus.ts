/**
 * @fileoverview Grimorio de Tonitrus.Max (Plus Plus).
 * Contiene la definición de la evolución final del hechizo de rayo.
 */

import type { Habilidad } from '@/lib/types';

export const TONITRUS_MAX: Habilidad = {
    id: 'skill-mage-lightning-3',
    nombre: 'Tonitrus.Max',
    descripcion: 'Desata una devastadora Tormenta de Iones, infligiendo daño masivo con una alta probabilidad de aturdir al objetivo y anular su turno.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.45, duracion: 1 }],
    evolucionDe: 'skill-mage-lightning-2',
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { 
            valor: [180, 200, 225, 250, 280],
            costeMana: [48, 55, 63, 72, 82],
            valorEfectoSecundario: ['45%', '48%', '52%', '56%', '60%'],
        },
    },
};
