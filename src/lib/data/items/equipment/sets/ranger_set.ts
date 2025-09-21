/**
 * @fileOverview Define el conjunto de equipo legendario para la clase Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';

// --- Armas ---
export const ARCO_SUSURRO_VIENTO: EquipmentItem = {
    id: 'set-ranger-weapon',
    nombre: 'Arco "Susurro del Viento"',
    stats: {
        'Daño': '90-130',
        'destreza': '+30',
        'velocidadAtaque': '+10%',
        'Efecto': 'Recupera 6% de Energía por golpe básico.',
    },
    type: 'armaDosManos',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 54000,
    precioVenta: 13500,
};

// --- Armadura ---
export const CAPUCHA_OJO_HALCON: EquipmentItem = {
    id: 'set-ranger-head',
    nombre: 'Capucha del Ojo de Halcón',
    stats: { 'destreza': '+20', 'precision': '+5%' },
    type: 'cabeza',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 22000,
    precioVenta: 5500,
};

export const ARMADURA_CUERO_WYVERN: EquipmentItem = {
    id: 'set-ranger-chest',
    nombre: 'Armadura de Cuero de Wyvern',
    stats: { 'agilidad': '+20', 'destreza': '+10' },
    type: 'pecho',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 30000,
    precioVenta: 7500,
};

export const GUANTELETES_TIRO_CERTERO: EquipmentItem = {
    id: 'set-ranger-gloves',
    nombre: 'Guanteletes de Tiro Certero',
    stats: { 'destreza': '+18', 'probCritico': '+5%' },
    type: 'guantes',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 19000,
    precioVenta: 4750,
};

export const ZAINOS_CAMINANTE_SILENCIOSO: EquipmentItem = {
    id: 'set-ranger-legs',
    nombre: 'Zainos del Caminante Silencioso',
    stats: { 'agilidad': '+15', 'evasion': '+5%' },
    type: 'piernas',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 23000,
    precioVenta: 5750,
};

export const BOTAS_RASTRO_FANTASMA: EquipmentItem = {
    id: 'set-ranger-feet',
    nombre: 'Botas del Rastro Fantasma',
    stats: { 'agilidad': '+15', 'movimiento': '+2' },
    type: 'pies',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 17000,
    precioVenta: 4250,
};

export const RANGER_LEGENDARY_SET: EquipmentItem[] = [
    CAPUCHA_OJO_HALCON,
    ARMADURA_CUERO_WYVERN,
    GUANTELETES_TIRO_CERTERO,
    ZAINOS_CAMINANTE_SILENCIOSO,
    BOTAS_RASTRO_FANTASMA,
    ARCO_SUSURRO_VIENTO,
];
