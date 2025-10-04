/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * Define la habilidad pasiva que otorga bonos mixtos (plano y porcentual).
 */
import type { Habilidad } from '@/lib/types';

export const VOLUNTAD_DEL_COLOSO: Habilidad = {
    id: 'skill-warrior-colossus-will',
    nombre: 'Voluntad del Coloso',
    descripcion: 'Tu voluntad es tan férrea como la de un gigante, otorgándote una bonificación a tus Puntos de Vida y tu Vitalidad.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 3,
    stats: {
        flats: {
            hpMax: [50, 65, 80, 100, 125],
        },
        percents: {
            vitalidad: [5, 6, 7, 8, 10],
        }
    },
    maestria: {
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: {},
    },
};
