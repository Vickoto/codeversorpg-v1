/**
 * @fileOverview Exporta el conjunto legendario completo del Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';
import { YELMO_OBSIDIANA_INEXORABLE } from './helmet';
import { PLACAS_COLOSO_IMBATIBLE } from './chest';
import { GUANTELETES_PUÑO_MONTAÑA } from './gloves';
import { GREBAS_TERREMOTO } from './legs';
import { ESCARPES_LEVIATAN } from './feet';
import { MANDOBLE_SEGADOR_ENTROPIA } from './weapon';

export const WARRIOR_LEGENDARY_SET: EquipmentItem[] = [
    YELMO_OBSIDIANA_INEXORABLE,
    PLACAS_COLOSO_IMBATIBLE,
    GUANTELETES_PUÑO_MONTAÑA,
    GREBAS_TERREMOTO,
    ESCARPES_LEVIATAN,
    MANDOBLE_SEGADOR_ENTROPIA,
];
