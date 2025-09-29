/**
 * @fileoverview Pergamino de Venta: Veterano de Batalla.
 * Contiene la definición de la habilidad pasiva de Constitución del Guerrero,
 * destinada a ser vendida por el Mercader de Habilidades.
 * v2.0: Se ajusta el nivel requerido a 1.
 */

import type { Habilidad } from "@/lib/types";

export const VETERANO_DE_BATALLA: Habilidad = {
    id: 'skill-warrior-battle-veteran',
    nombre: 'Veterano de Batalla',
    descripcion: 'Tu cuerpo se ha acostumbrado al rigor del combate, aumentando permanentemente tu Constitución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1, // Talento de tutor, no ligado a nivel de Job
    bono: {
        tipo: 'constitucion',
        valorPorNivel: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    },
    maestria: {
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    },
};
