/**
 * @fileoverview Grimorio de Muro de Fuego() (Base).
 * Contiene la definición del hechizo AoE fundamental de fuego.
 */

import type { Habilidad } from '@/lib/types';

export const MURO_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fire-aoe-1',
    nombre: 'Muro de Fuego',
    descripcion: 'Invoca una pared de llamas que arrasa a todos los enemigos, con una probabilidad de aplicar Quemadura. La maestría mejora su alcance y poder destructivo.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'Mago',
    nivelRequerido: 9,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.8 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.4, duracion: 2 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-fire-aoe-2',
    },
    maestria: {
        costeMejora: [], // No se mejora con PJ
        efectosPorNivel: { 
            valor: [25, 30, 35, 42, 50],
            costeMana: [25, 29, 34, 39, 45],
        },
    },
};
