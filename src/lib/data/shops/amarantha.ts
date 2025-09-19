/**
 * @fileOverview Define el inventario inicial de la tienda de Amarantha.
 */

import type { ShopInventory } from '@/lib/types';
import { NoviceGear } from '@/lib/data/items/equipment';

// Extraemos los IDs de todo el equipo de novato.
const noviceGearIds = NoviceGear.map(item => item.id);

export const AMARANTHA_INVENTORY_CHAPTER_1: ShopInventory = [
    {
        category: 'Equipo',
        subCategories: {
            'Equipo de Novato': noviceGearIds,
        }
    },
    // Aquí se añadirían futuras categorías como "Consumibles" o "Materiales".
];
