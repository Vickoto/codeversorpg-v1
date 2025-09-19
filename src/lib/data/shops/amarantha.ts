/**
 * @fileOverview Define el inventario inicial de la tienda de Amarantha.
 */

import type { ShopInventory } from '@/lib/types';
import { NoviceGear } from '@/lib/data/items/equipment';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from '../items/consumables';
import { PIEL_LOBO } from '../items/materials';

const noviceGearIds = NoviceGear.map(item => item.id);

export const AMARANTHA_INVENTORY_CHAPTER_1: ShopInventory = [
    {
        category: 'Equipo',
        subCategories: {
            'Equipo de Novato': noviceGearIds,
        }
    },
    {
        category: 'Consumibles',
        subCategories: {
            'Pociones': [POCION_CURACION_PEQUENA.id, POCION_MANA_PEQUENA.id],
        }
    },
    {
        category: 'Materiales',
        subCategories: {
            'Drops de Monstruos': [PIEL_LOBO.id],
        }
    }
];
