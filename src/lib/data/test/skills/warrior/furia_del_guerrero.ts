/**
 * @fileoverview Grimorio de Prueba: Furia del Guerrero (Refundado).
 * Ascendido a Ultimate Pasiva de Nivel 10, con poder recalibrado y un
 * límite de maestría de 5, según la nueva Ley de Ultimates Pasivas.
 */

import type { Habilidad } from '@/lib/types';

export const FURIA_DEL_GUERRERO: Habilidad = {
    id: 'skill-warrior-fury', // Se mantiene un ID simple y canónico
    nombre: 'Furia del Guerrero',
    descripcion: 'Un talento Ultimate que canaliza tu ira interior en poder puro. Otorga un bono permanente a la Fuerza.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    stats: {
        'fuerza': [5, 10, 15, 20, 25] // +5 por nivel, hasta Nv. 5
    },
    maestria: {
        costeMejora: [5, 6, 7, 8], // Coste para subir a nivel 2, 3, 4, 5
        efectosPorNivel: { },
    },
};
