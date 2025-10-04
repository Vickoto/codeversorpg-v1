/**
 * @fileoverview Grimorio Forjado: Piel de Hierro.
 * v9.0: Restaurado a la Ley del Poder Individual y cambiado para otorgar Constitución.
 */
import type { Habilidad } from '@/lib/types';

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-iron-skin',
    nombre: 'Piel de Hierro()',
    descripcion: 'Tu cuerpo se acostumbra al castigo, aumentando permanentemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 6,
    stats: {
        'constitucion': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    },
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-iron-skin-pro',
    },
    maestria: {
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4],
        efectosPorNivel: { },
    },
};

export const PIEL_DE_HIERRO_PRO: Habilidad = {
    id: 'skill-warrior-iron-skin-pro',
    nombre: 'Piel de Hierro.Pro',
    descripcion: 'Tu cuerpo es una fortaleza de carne y hueso, aumentando considerablemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 16,
    stats: {
        'constitucion': [12, 14, 16, 18, 21]
    },
    evolucionDe: 'skill-warrior-iron-skin',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-iron-skin-max',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4],
        efectosPorNivel: { },
    },
};

export const PIEL_DE_HIERRO_MAX: Habilidad = {
    id: 'skill-warrior-iron-skin-max',
    nombre: 'Piel de Hierro.Max',
    descripcion: 'Tu constitución es sobrehumana, capaz de soportar castigos que derribarían a otros.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 26,
    stats: {
        'constitucion': [25, 29, 33, 38, 45]
    },
    evolucionDe: 'skill-warrior-iron-skin-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { },
    },
};
