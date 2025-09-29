/**
 * @fileoverview Grimorio de Golpe de Escudo (Base).
 * Contiene la definición de la habilidad de control del Guerrero.
 * Refundado para vivir en el universo de simulación.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO: Habilidad = {
    id: 'skill-warrior-shield-bash',
    nombre: 'Golpe de Escudo',
    descripcion: 'Un golpe contundente con el escudo. Su descripción insinúa que puede ser mejorado con talentos pasivos para aturdir al enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    costeEnergia: 15,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }],
    maestria: {
        costeMejora: [], // No se mejora con PJ
        efectosPorNivel: { 
            valor: [25, 30, 35, 40, 45],
            costeEnergia: [15, 17, 19, 21, 23],
        },
    },
};
