/**
 * @fileoverview Grimorio Forjado: Golpe de Escudo() (Base).
 * Contiene la definición de la habilidad fundamental de control del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO_BASE: Habilidad = {
    id: 'skill-warrior-shield-bash-1',
    nombre: 'Golpe de Escudo()',
    descripcion: 'Un golpe contundente con el escudo que puede aturdir al enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.15, duracion: 1 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-shield-bash-2',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: {
            valor: [25, 30, 35, 40, 45],
            costeEnergia: [15, 17, 19, 21, 23],
            valorEfectoSecundario: ['15%', '17%', '19%', '21%', '24%'],
        },
    },
};
