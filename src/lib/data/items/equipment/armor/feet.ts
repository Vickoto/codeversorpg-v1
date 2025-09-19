/**
 * @fileOverview Define las botas del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const STALWART_RECRUIT_BOOTS: EquipmentItem = {
  id: 'novice-tank-feet',
  nombre: 'Botas de Recluta Endebles',
  stats: {
    'constitucion': '+1',
  },
  type: 'pies',
  class: 'novice',
  rarity: 'common',
  precioCompra: 100,
  precioVenta: 25,
};

export const VANGUARD_RECRUIT_SHOES: EquipmentItem = {
    id: 'novice-str-feet',
    nombre: 'Zapatos de Vanguardia de Recluta',
    stats: {
        'agilidad': '+1',
    },
    type: 'pies',
    class: 'novice',
    rarity: 'common',
    precioCompra: 90,
    precioVenta: 22,
};

export const ALL_FEET_ARMOR = [STALWART_RECRUIT_BOOTS, VANGUARD_RECRUIT_SHOES];
