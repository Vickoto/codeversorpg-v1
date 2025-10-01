/**
 * @fileoverview Grimorio Forjado: Golpe de Escudo.Max.
 * Evolución final de la habilidad de control del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO_MAX: Habilidad = {
    id: 'skill-warrior-shield-bash-3',
    nombre: 'Golpe de Escudo.Max',
    descripcion: 'Un impacto cataclísmico que hace temblar la tierra y casi garantiza el aturdimiento del enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 23,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.3 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.35, duracion: 1 }],
    evolucionDe: 'skill-warrior-shield-bash-2',
    maestria: {
        costeMejora: [4, 5, 5, 6],
        efectosPorNivel: {
            valor: [110, 125, 145, 170, 200],
            costeEnergia: [30, 33, 37, 42, 48],
            valorEfectoSecundario: ['35%', '38%', '42%', '46%', '50%'],
        },
    },
};
