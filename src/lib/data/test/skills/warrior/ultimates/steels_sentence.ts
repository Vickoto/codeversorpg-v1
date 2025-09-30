/**
 * @fileoverview Grimorio Forjado: Sentencia del Acero (Ultimate).
 * Contiene la definición de la nueva habilidad Ultimate del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const SENTENCIA_DEL_ACERO: Habilidad = {
    id: 'skill-warrior-ultimate-steels-sentence',
    nombre: 'Sentencia del Acero',
    descripcion: 'Un golpe de ejecución que inflige daño masivo a un solo objetivo y lo deja Vulnerable, aumentando todo el daño que recibe.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 6,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.5 }],
    efectosSecundarios: [{ efectoId: 'vulnerable', probabilidad: 1.0, duracion: 3, valorFijo: '+25%' }],
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { 
            valor: [200, 240, 280, 320, 370],
        },
    },
};
