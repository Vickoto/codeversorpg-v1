/**
 * @fileoverview Grimorio de Glacies() (Base).
 * Contiene la definición del hechizo fundamental de hielo.
 * Ahora invoca el efecto desde la Biblioteca Universal.
 */

import type { Habilidad } from '@/lib/types';

export const GLACIES: Habilidad = {
    id: 'skill-mage-ice-1',
    nombre: 'Glacies()',
    descripcion: 'El hechizo de hielo fundamental. Lanza fragmentos de datos congelados que infligen daño y aplican Congelación Profunda, ralentizando al enemigo. La práctica constante es el camino a sus evoluciones: Glacies.Pro y Glacies.Max.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.9 }],
    efectosSecundarios: [{ efectoId: 'congelacionProfunda', probabilidad: 0.8, duracion: 2, valorFijo: '-15%' }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-ice-2',
    },
    maestria: {
        costeMejora: [1, 1, 2, 2],
        efectosPorNivel: { 
            valor: [25, 32, 40, 50, 62],
            costeMana: [12, 15, 18, 22, 26],
            valorEfectoSecundario: ['-15%', '-18%', '-21%', '-25%', '-30%'],
        },
    },
};
