/**
 * @fileoverview Grimorio de Corte Poderoso.Pro (Plus).
 * Contiene la definición de la primera evolución del ataque principal del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const CORTE_PODEROSO_PRO: Habilidad = {
    id: 'skill-warrior-power-cleave-2',
    nombre: 'Corte Poderoso.Pro',
    descripcion: 'El Corte Poderoso, refinado. El impacto es tan fuerte que puede romper armaduras. Puede evolucionar a Corte Poderoso.Max.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1, // Se desbloquea por evolución
    escalaCon: [{ atributo: 'fuerza', modificador: 1.8 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'reduccionDefensa', probabilidad: 0.3, duracion: 2, valorFijo: '-15%' }],
    evolucionDe: 'skill-warrior-power-cleave-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-power-cleave-3',
    },
    maestria: {
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { 
            valor: [125, 140, 160, 185, 210],
            costeEnergia: [32, 35, 38, 42, 46],
        },
    },
};
