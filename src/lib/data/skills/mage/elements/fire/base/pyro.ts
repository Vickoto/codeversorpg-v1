/**
 * @fileoverview Grimorio de Ignis() (Base).
 * Contiene la definición del hechizo fundamental de fuego.
 */

import type { Habilidad } from '@/lib/types';

export const IGNIS: Habilidad = {
    id: 'skill-mage-fire-1',
    nombre: 'Ignis()',
    descripcion: 'Un hechizo de fuego fundamental. Lanza una esfera ígnea que inflige daño y tiene probabilidad de aplicar Quemadura. Con la práctica constante, este hechizo puede evolucionar a formas más devastadoras como Ignis.Pro y Ignis.Max.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.3, duracion: 3 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-fire-2',
    },
    maestria: {
        costeMejora: [], // No se mejora con PJ
        efectosPorNivel: { 
            valor: [30, 38, 47, 58, 70],
            costeMana: [10, 12, 14, 17, 20],
        },
    },
};
