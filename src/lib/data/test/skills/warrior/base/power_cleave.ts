/**
 * @fileoverview Grimorio de Corte Poderoso() (Base).
 * Contiene la definición del hechizo fundamental de daño del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-cleave-1',
    nombre: 'Corte Poderoso()',
    descripcion: 'Un ataque brutal que consume mucha energía pero inflige daño masivo a un solo objetivo. La práctica constante desata su verdadero potencial: Corte Poderoso.Pro y Corte Poderoso.Max.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-power-cleave-2',
    },
    maestria: {
        costeMejora: [], // No se mejora con PJ
        efectosPorNivel: { 
            valor: [40, 50, 65, 80, 100],
            costeEnergia: [20, 22, 24, 27, 30],
        },
    },
};
