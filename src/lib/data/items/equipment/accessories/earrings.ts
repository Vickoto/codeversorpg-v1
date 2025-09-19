/**
 * @fileOverview Define los aretes del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const RECRUIT_EARRINGS: EquipmentItem = {
    id: 'novice-earrings',
    nombre: 'Aretes de Latón',
    stats: {
        'inteligencia': '+1',
    },
    type: 'aretes',
    class: 'novice',
    rarity: 'common',
    precioCompra: 80,
    precioVenta: 20,
};

export const ALL_EARRINGS = [RECRUIT_EARRINGS];
