/**
 * @fileOverview Equipamiento inicial para la clase Novato.
 * Contiene los conjuntos de armadura, armas y accesorios para principiantes.
 */
import type { EquipmentItem } from '@/lib/types';

// --- Conjunto de Tanque: Armadura de Recluta Endeble ---

export const STALWART_RECRUIT_HELM: EquipmentItem = {
  id: 'novice-tank-head',
  nombre: 'Yelmo de Recluta Endeble',
  stats: {
    'vitalidad': '+2',
  },
  type: 'cabeza',
  class: 'novice',
  rarity: 'common',
};

export const STALWART_RECRUIT_ARMOR: EquipmentItem = {
  id: 'novice-tank-chest',
  nombre: 'Armadura de Recluta Endeble',
  stats: {
    'vitalidad': '+3',
    'constitucion': '+1',
  },
  type: 'pecho',
  class: 'novice',
  rarity: 'common',
};

export const STALWART_RECRUIT_GREAVES: EquipmentItem = {
  id: 'novice-tank-legs',
  nombre: 'Grebas de Recluta Endebles',
  stats: {
    'vitalidad': '+2',
  },
  type: 'piernas',
  class: 'novice',
  rarity: 'common',
};

export const STALWART_RECRUIT_BOOTS: EquipmentItem = {
  id: 'novice-tank-feet',
  nombre: 'Botas de Recluta Endebles',
  stats: {
    'constitucion': '+1',
  },
  type: 'pies',
  class: 'novice',
  rarity: 'common',
};

export const StalwartRecruitSet: EquipmentItem[] = [
    STALWART_RECRUIT_HELM,
    STALWART_RECRUIT_ARMOR,
    STALWART_RECRUIT_GREAVES,
    STALWART_RECRUIT_BOOTS,
];

// --- Conjunto de Fuerza: Atuendo de Vanguardia de Recluta ---

export const VANGUARD_RECRUIT_HOOD: EquipmentItem = {
    id: 'novice-str-head',
    nombre: 'Capucha de Vanguardia de Recluta',
    stats: {
        'fuerza': '+1',
    },
    type: 'cabeza',
    class: 'novice',
    rarity: 'common',
};

export const VANGUARD_RECRUIT_GARB: EquipmentItem = {
    id: 'novice-str-chest',
    nombre: 'Atuendo de Vanguardia de Recluta',
    stats: {
        'fuerza': '+2',
    },
    type: 'pecho',
    class: 'novice',
    rarity: 'common',
};

export const VANGUARD_RECRUIT_GLOVES: EquipmentItem = {
    id: 'novice-str-gloves',
    nombre: 'Guantes de Vanguardia de Recluta',
    stats: {
        'fuerza': '+1',
    },
    type: 'guantes',
    class: 'novice',
    rarity: 'common',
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
};

export const VanguardRecruitSet: EquipmentItem[] = [
    VANGUARD_RECRUIT_HOOD,
    VANGUARD_RECRUIT_GARB,
    VANGUARD_RECRUIT_LEGGINGS,
    VANGUARD_RECRUIT_SHOES,
];

// --- Armas de Novato ---

export const NOVICE_SWORD: EquipmentItem = {
    id: 'novice-sword',
    nombre: 'Espada Corta de Recluta',
    stats: {
        'Daño': '3-5',
    },
    type: 'arma',
    class: 'novice',
    rarity: 'common',
};

export const NOVICE_DAGGER: EquipmentItem = {
    id: 'novice-dagger',
    nombre: 'Daga de Recluta',
    stats: {
        'Daño': '2-4',
        'agilidad': '+1',
    },
    type: 'arma',
    class: 'novice',
    rarity: 'common',
};

export const NOVICE_2H_SWORD: EquipmentItem = {
    id: 'novice-2h-sword',
    nombre: 'Mandoble de Recluta',
    stats: {
        'Daño': '5-8',
    },
    type: 'armaDosManos',
    class: 'novice',
    rarity: 'common',
};

export const NOVICE_SHIELD: EquipmentItem = {
    id: 'novice-shield',
    nombre: 'Escudo de Madera de Recluta',
    stats: {
        'Defensa': '+5',
    },
    type: 'escudo',
    class: 'novice',
    rarity: 'common',
};

// --- Accesorios de Novato ---

export const RECRUIT_PAULDRONS: EquipmentItem = {
    id: 'novice-shoulders',
    nombre: 'Hombreras de Recluta',
    stats: {
        'vitalidad': '+1',
    },
    type: 'hombros',
    class: 'novice',
    rarity: 'common',
};

export const RECRUIT_CLOAK: EquipmentItem = {
    id: 'novice-cloak',
    nombre: 'Capa de Viajero Desgastada',
    stats: {
        'vitalidad': '+1',
    },
    type: 'capa',
    class: 'novice',
    rarity: 'common',
};

export const RECRUIT_RING: EquipmentItem = {
    id: 'novice-ring',
    nombre: 'Anillo de Cobre Simple',
    stats: {
        'suerte': '+1',
    },
    type: 'anillo',
    class: 'novice',
    rarity: 'common',
};

export const RECRUIT_AMULET: EquipmentItem = {
    id: 'novice-amulet',
    nombre: 'Amuleto de la Suerte Gastado',
    stats: {
        'suerte': '+1',
    },
    type: 'amuleto',
    class: 'novice',
    rarity: 'common',
};

export const RECRUIT_EARRINGS: EquipmentItem = {
    id: 'novice-earrings',
    nombre: 'Aretes de Latón',
    stats: {
        'inteligencia': '+1',
    },
    type: 'aretes',
    class: 'novice',
    rarity: 'common',
};
