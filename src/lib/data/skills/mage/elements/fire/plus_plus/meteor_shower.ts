/**
 * @fileoverview Grimorio de Lluvia de Meteoros (Ultimate).
 * Contiene la definición del hechizo Ultimate de Fuego.
 */

import type { Habilidad } from '@/lib/types';

export const LLUVIA_DE_METEOROS: Habilidad = {
    id: 'skill-mage-fire-ultimate-1',
    nombre: 'Lluvia de Meteoros',
    descripcion: 'Invoca una devastadora lluvia de meteoritos que golpea a todos los enemigos, infligiendo daño masivo y con una alta probabilidad de aplicar Quemadura.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'Mago',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 6,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.5 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.7, duracion: 3 }],
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { 
            valor: [180, 210, 245, 285, 330, 380],
            costeMana: [], // Los ultimates no tienen coste
        },
    },
};
