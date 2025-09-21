/**
 * @fileOverview Define el conjunto de equipo legendario para la clase Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';

// --- Armas ---
export const MANDOBLE_SEGADOR_ENTROPIA: EquipmentItem = {
    id: 'set-warrior-weapon',
    nombre: 'Mandoble "Segador de Entropía"',
    stats: {
        'Daño': '120-180',
        'fuerza': '+30',
        'dañoCritico': '+25%',
        'Efecto': 'Recupera 5% de Energía por golpe básico.',
    },
    type: 'armaDosManos',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 60000,
    precioVenta: 15000,
};

// --- Armadura ---
export const YELMO_OBSIDIANA_INEXORABLE: EquipmentItem = {
    id: 'set-warrior-head',
    nombre: 'Yelmo de Obsidiana Inexorable',
    stats: { 'fuerza': '+15', 'vitalidad': '+10' },
    type: 'cabeza',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 25000,
    precioVenta: 6250,
};

export const PLACAS_COLOSO_IMBATIBLE: EquipmentItem = {
    id: 'set-warrior-chest',
    nombre: 'Placas del Coloso Imbatible',
    stats: { 'fuerza': '+20', 'vitalidad': '+20', 'defensaFisica': '+15%' },
    type: 'pecho',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 35000,
    precioVenta: 8750,
};

export const GUANTELETES_PUÑO_MONTAÑA: EquipmentItem = {
    id: 'set-warrior-gloves',
    nombre: 'Guanteletes del Puño de la Montaña',
    stats: { 'fuerza': '+18', 'constitucion': '+5' },
    type: 'guantes',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 20000,
    precioVenta: 5000,
};

export const GREBAS_TERREMOTO: EquipmentItem = {
    id: 'set-warrior-legs',
    nombre: 'Grebas del Terremoto',
    stats: { 'vitalidad': '+15', 'constitucion': '+10' },
    type: 'piernas',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 28000,
    precioVenta: 7000,
};

export const ESCARPES_LEVIATAN: EquipmentItem = {
    id: 'set-warrior-feet',
    nombre: 'Escarpes del Leviatán',
    stats: { 'constitucion': '+15', 'resistenciaAturdimiento': '+20%' },
    type: 'pies',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 18000,
    precioVenta: 4500,
};

export const WARRIOR_LEGENDARY_SET: EquipmentItem[] = [
    YELMO_OBSIDIANA_INEXORABLE,
    PLACAS_COLOSO_IMBATIBLE,
    GUANTELETES_PUÑO_MONTAÑA,
    GREBAS_TERREMOTO,
    ESCARPES_LEVIATAN,
    MANDOBLE_SEGADOR_ENTROPIA,
];
