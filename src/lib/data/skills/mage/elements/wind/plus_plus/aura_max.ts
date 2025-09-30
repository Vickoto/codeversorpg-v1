/**
 * @fileoverview Grimorio de Aura.Max (Plus Plus).
 * Contiene la definición de la evolución final del hechizo de viento.
 */

import type { Habilidad } from '@/lib/types';

export const AURA_MAX: Habilidad = {
    id: 'skill-mage-wind-3',
    nombre: 'Aura.Max',
    descripcion: 'Invoca un Ciclón Segador, un devastador ataque de área que golpea a todos los enemigos y aplica Cuchilla de Viento con alta probabilidad.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'Mago',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'cuchillaViento', probabilidad: 0.8, duracion: 4 }],
    evolucionDe: 'skill-mage-wind-2',
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { 
            valor: [160, 185, 215, 250, 290],
            costeMana: [60, 70, 82, 95, 110],
        },
    },
};
