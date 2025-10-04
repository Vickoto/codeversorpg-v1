/**
 * @fileoverview Grimorio Forjado: Sentencia del Acero (Ultimate).
 * Contiene la definición de la habilidad Ultimate de daño y debuff.
 */

import type { Habilidad } from '@/lib/types';

export const SENTENCIA_DEL_ACERO: Habilidad = {
    id: 'skill-warrior-steels-sentence',
    nombre: 'Sentencia del Acero',
    descripcion: 'Un golpe de ejecución que inflige daño masivo y deja al objetivo Vulnerable, aumentando todo el daño que recibe.',
    tipo: 'Ultimate',
    esUltimate: true,
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.5 }],
    efectosSecundarios: [{ efectoId: 'vulnerable', probabilidad: 1.0, duracion: 2, valorFijo: '+25%' }],
    maestria: {
        costeMejora: [4, 5, 6, 7],
        efectosPorNivel: { 
            valor: [150, 180, 215, 250, 300],
            valorEfectoSecundario: ['+25%', '+28%', '+32%', '+36%', '+40%'],
        },
    },
};
