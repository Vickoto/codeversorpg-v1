/**
 * @fileOverview Exporta el conjunto legendario completo del Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';
import { CAPUCHA_OJO_HALCON } from './helmet';
import { ARMADURA_CUERO_WYVERN } from './chest';
import { GUANTELETES_TIRO_CERTERO } from './gloves';
import { ZAINOS_CAMINANTE_SILENCIOSO } from './legs';
import { BOTAS_RASTRO_FANTASMA } from './feet';
import { ARCO_SUSURRO_VIENTO } from './weapon';

export const RANGER_LEGENDARY_SET: EquipmentItem[] = [
    CAPUCHA_OJO_HALCON,
    ARMADURA_CUERO_WYVERN,
    GUANTELETES_TIRO_CERTERO,
    ZAINOS_CAMINANTE_SILENCIOSO,
    BOTAS_RASTRO_FANTASMA,
    ARCO_SUSURRO_VIENTO,
];
