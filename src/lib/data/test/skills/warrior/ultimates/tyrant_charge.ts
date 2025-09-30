/**
 * @fileoverview Grimorio Forjado: Carga del Tirano (Ultimate Activa).
 * Contiene la definición de la nueva habilidad Ultimate activa del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const CARGA_DEL_TIRANO: Habilidad = {
    id: 'skill-warrior-ultimate-tyrant-charge',
    nombre: 'Carga del Tirano',
    descripcion: 'Te conviertes en un proyectil imparable, arrollando a todos los enemigos a tu paso con una fuerza devastadora y una alta probabilidad de aturdimiento.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 8,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.8 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.6, duracion: 1 }],
    maestria: {
        costeMejora: [6, 7, 8, 9, 11],
        efectosPorNivel: { 
            valor: [250, 290, 330, 380, 440],
        },
    },
};
