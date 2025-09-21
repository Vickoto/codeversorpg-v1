/**
 * @fileOverview Exporta el conjunto legendario completo del Mago.
 */

import type { EquipmentItem } from '@/lib/types';
import { TIARA_TEJEDOR_HECHIZOS } from './helmet';
import { TOGAS_INFINITO } from './chest';
import { GUANTES_CANALIZACION } from './gloves';
import { PANTALONES_FLUJO_MANA } from './legs';
import { ZAPATILLAS_TEJIDO_ESTELAR } from './feet';
import { BASTON_VACIO_ARCANO } from './weapon';

export const MAGE_LEGENDARY_SET: EquipmentItem[] = [
    TIARA_TEJEDOR_HECHIZOS,
    TOGAS_INFINITO,
    GUANTES_CANALIZACION,
    PANTALONES_FLUJO_MANA,
    ZAPATILLAS_TEJIDO_ESTELAR,
    BASTON_VACIO_ARCANO,
];
