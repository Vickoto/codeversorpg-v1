/**
 * @fileoverview Grimorio de Golpe de Escudo (Base).
 * Contiene la definición de la habilidad de control del Guerrero.
 * v3.0: Se añade el efecto secundario de aturdimiento a la versión base.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO: Habilidad = {
    id: 'skill-warrior-shield-bash',
    nombre: 'Golpe de Escudo()',
    descripcion: 'Un golpe contundente con el escudo que puede ser mejorado con talentos para aturdir al enemigo. La maestría desbloquea versiones más poderosas.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.15, duracion: 1, valorFijo: '15%' }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-shield-bash-2',
    },
    maestria: { 
        costeMejora: [1, 2, 2, 3], // 4 mejoras para llegar a nivel 5
        efectosPorNivel: { 
            valor: [25, 30, 35, 40, 45],
            costeEnergia: [15, 17, 19, 21, 23],
            valorEfectoSecundario: ['15%', '17%', '19%', '21%', '24%'], // Probabilidad de Aturdimiento
        } 
    }
};
