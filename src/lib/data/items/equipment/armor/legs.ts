/**
 * @fileOverview Define las armaduras de piernas del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const STALWART_RECRUIT_GREAVES: EquipmentItem = {
  id: 'novice-tank-legs',
  nombre: 'Grebas de Recluta Endebles',
  stats: {
    'vitalidad': '+2',
  },
  type: 'piernas',
  class: 'novice',
  rarity: 'common',
  precioCompra: 180,
  precioVenta: 45,
};

export const VANGUARD_RECRUIT_LEGGINGS: EquipmentItem = {
    id: 'novice-str-legs',
    nombre: 'Calzas de Vanguardia de Recluta',
    stats: {
        'fuerza': '+1',
        'agilidad': '+1'
    },
    type: 'piernas',
    class: 'novice',
    rarity: 'common',
    precioCompra: 170,
    precioVenta: 42,
};

export const ALL_LEGS_ARMOR = [STALWART_RECRUIT_GREAVES, VANGUARD_RECRUIT_LEGGINGS];
