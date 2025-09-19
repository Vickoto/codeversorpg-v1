/**
 * @fileOverview Define los objetos de misión del juego.
 */

import type { InventoryItem } from '@/lib/types';

export const NUCLEO_GOLEM: InventoryItem = {
    id: 'mission-golem-core',
    nombre: 'Núcleo de Golem',
    descripcion: 'Un núcleo de piedra que pulsa con una energía sorda. Prueba de la derrota de un Golem de Roca Dura.',
    cantidad: 1,
    precioCompra: 0,
    precioVenta: 0,
};

export const FRAGMENTO_ALMA_ACERO: InventoryItem = {
    id: 'mission-steel-soul-fragment',
    nombre: 'Fragmento del Alma de Acero',
    descripcion: 'La esencia del poder de Gargantúa, el Puño de Granito. Irradia una fuerza inquebrantable.',
    cantidad: 1,
    precioCompra: 0,
    precioVenta: 0,
};
