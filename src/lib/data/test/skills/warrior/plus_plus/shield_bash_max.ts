/**
 * @fileoverview Grimorio de Golpe de Escudo.Max (Plus Plus).
 * Contiene la definición de la evolución final del ataque con escudo del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO_MAX: Habilidad = {
    id: 'skill-warrior-shield-bash-3',
    nombre: 'Golpe de Escudo.Max',
    descripcion: 'Un impacto cataclísmico que hace temblar la tierra. Prácticamente garantiza el aturdimiento del objetivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.3 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.35, duracion: 1, valorFijo: '35%' }],
    evolucionDe: 'skill-warrior-shield-bash-2',
    maestria: {
        costeMejora: [3, 4, 5, 5, 6],
        efectosPorNivel: { 
            valor: [110, 125, 145, 170, 200],
            costeEnergia: [30, 33, 37, 42, 48],
            valorEfectoSecundario: ['35%', '38%', '42%', '46%', '50%'],
        },
    },
};
