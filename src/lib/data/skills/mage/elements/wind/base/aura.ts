/**
 * @fileoverview Grimorio de Aura() (Base).
 * Contiene la definición del hechizo fundamental de viento.
 * Ahora invoca el efecto desde la Biblioteca Universal.
 */

import type { Habilidad } from '@/lib/types';

export const AURA: Habilidad = {
    id: 'skill-mage-wind-1',
    nombre: 'Aura()',
    descripcion: 'Invoca una afilada hoja de viento para cortar a un enemigo. Tiene una alta probabilidad de aplicar Cuchilla de Viento, un sangrado que ignora parte de la armadura. Evoluciona con la práctica.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    efectosSecundarios: [{ efectoId: 'cuchillaViento', probabilidad: 0.7, duracion: 3 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-wind-2',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: { 
            valor: [35, 42, 50, 60, 72],
            costeMana: [18, 22, 26, 31, 37],
        },
    },
};
