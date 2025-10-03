/**
 * @fileoverview Grimorio Forjado: Piel de Hierro.
 * Define la habilidad pasiva de defensa del Guerrero.
 * v5.0: Se incrusta directamente la definición del bono.
 */
import type { Habilidad } from '@/lib/types';

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-iron-skin',
    nombre: 'Piel de Hierro()',
    descripcion: 'Tu piel se endurece como el acero, aumentando permanentemente tu Defensa Física.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 6,
    bono: {
        tipo: 'defensaFisica',
        valorPorNivel: [5, 8, 11, 14, 17, 20, 24, 28, 32, 37]
    },
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-iron-skin-pro',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { valor: [5, 8, 11, 14, 17, 20, 24, 28, 32, 37] },
    },
};

export const PIEL_DE_HIERRO_PRO: Habilidad = {
    id: 'skill-warrior-iron-skin-pro',
    nombre: 'Piel de Hierro.Pro',
    descripcion: 'Tu piel adquiere la resistencia del acero forjado en estrellas, aumentando considerablemente tu Defensa Física.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 16,
    bono: {
        tipo: 'defensaFisica',
        valorPorNivel: [40, 45, 52, 60, 70]
    },
    evolucionDe: 'skill-warrior-iron-skin',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-iron-skin-max',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: [40, 45, 52, 60, 70] },
    },
};

export const PIEL_DE_HIERRO_MAX: Habilidad = {
    id: 'skill-warrior-iron-skin-max',
    nombre: 'Piel de Hierro.Max',
    descripcion: 'Tu piel es una fortaleza viviente, casi impenetrable para los ataques físicos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 26,
    bono: {
        tipo: 'defensaFisica',
        valorPorNivel: [75, 85, 95, 110, 130]
    },
    evolucionDe: 'skill-warrior-iron-skin-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: [75, 85, 95, 110, 130] },
    },
};
