/**
 * @fileoverview Grimorio Forjado: Corazón de León.
 * Un talento pasivo que otorga bonos a múltiples estadísticas.
 * v2.0: Se añade la propiedad `maestria` para prevenir errores de compilación.
 */

import type { Habilidad } from '@/lib/types';

export const CORAZON_DE_LEON_BLUEPRINT: Habilidad = {
    id: 'blueprint-lionheart',
    nombre: 'Corazón de León (Plano)',
    descripcion: 'Un talento pasivo que otorga un bono a la Fuerza y la Constitución. Este es un plano visual y no puede ser aprendido.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    stats: {
        'fuerza': [10],
        'constitucion': [10]
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: {},
    },
};
