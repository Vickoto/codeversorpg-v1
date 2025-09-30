/**
 * @fileoverview Grimorio de Tonitrus() (Base).
 * Contiene la definición del hechizo fundamental de rayo.
 * Ahora invoca el efecto desde la Biblioteca Universal.
 */

import type { Habilidad } from '@/lib/types';

export const TONITRUS: Habilidad = {
    id: 'skill-mage-lightning-1',
    nombre: 'Tonitrus()',
    descripcion: 'Invoca una descarga de código voltaico que inflige daño de rayo y puede aturdir al objetivo por un turno. La maestría incrementa el daño y la probabilidad de aturdimiento.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.15, duracion: 1 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-lightning-2',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: { 
            valor: [40, 50, 60, 72, 85], // Daño
            costeMana: [15, 18, 21, 25, 29],
            valorEfectoSecundario: ['15%', '18%', '22%', '26%', '30%'], // Probabilidad de aturdimiento
        },
    },
};
