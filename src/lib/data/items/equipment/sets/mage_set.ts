/**
 * @fileOverview Define el conjunto de equipo legendario para la clase Mago.
 */

import type { EquipmentItem } from '@/lib/types';

// --- Armas ---
export const BASTON_VACIO_ARCANO: EquipmentItem = {
    id: 'set-mage-weapon',
    nombre: 'Bastón del Vacío Arcano',
    stats: {
        'Daño Mágico': '100-150',
        'inteligencia': '+30',
        'manaMax': '+150',
        'Efecto': 'Recupera 5% de Maná por golpe básico.',
    },
    type: 'armaDosManos',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 55000,
    precioVenta: 13750,
};

// --- Armadura ---
export const TIARA_TEJEDOR_HECHIZOS: EquipmentItem = {
    id: 'set-mage-head',
    nombre: 'Tiara del Tejedor de Hechizos',
    stats: { 'inteligencia': '+20', 'manaMax': '+50' },
    type: 'cabeza',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 22000,
    precioVenta: 5500,
};

export const TOGAS_INFINITO: EquipmentItem = {
    id: 'set-mage-chest',
    nombre: 'Togas del Infinito',
    stats: { 'inteligencia': '+25', 'defensaMagica': '+15%' },
    type: 'pecho',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 32000,
    precioVenta: 8000,
};

export const GUANTES_CANALIZACION: EquipmentItem = {
    id: 'set-mage-gloves',
    nombre: 'Guantes de Canalización',
    stats: { 'inteligencia': '+15', 'velocidadLanzamiento': '+10%' },
    type: 'guantes',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 18000,
    precioVenta: 4500,
};

export const PANTALONES_FLUJO_MANA: EquipmentItem = {
    id: 'set-mage-legs',
    nombre: 'Pantalones del Flujo de Maná',
    stats: { 'inteligencia': '+18', 'regeneracionMana': '+5' },
    type: 'piernas',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 24000,
    precioVenta: 6000,
};

export const ZAPATILLAS_TEJIDO_ESTELAR: EquipmentItem = {
    id: 'set-mage-feet',
    nombre: 'Zapatillas de Tejido Estelar',
    stats: { 'inteligencia': '+12', 'agilidad': '+5' },
    type: 'pies',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 16000,
    precioVenta: 4000,
};

export const MAGE_LEGENDARY_SET: EquipmentItem[] = [
    TIARA_TEJEDOR_HECHIZOS,
    TOGAS_INFINITO,
    GUANTES_CANALIZACION,
    PANTALONES_FLUJO_MANA,
    ZAPATILLAS_TEJIDO_ESTELAR,
    BASTON_VACIO_ARCANO,
];
