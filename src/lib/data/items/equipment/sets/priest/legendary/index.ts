/**
 * @fileOverview Exporta el conjunto legendario completo del Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';
import { MITRA_VIDA_RADIANT } from './helmet';
import { HABITO_SANTIFICADO } from './chest';
import { GUANTES_BENDICION } from './gloves';
import { FAJA_FE_INQUEBRANTABLE } from './legs';
import { SANDALIAS_PEREGRINO } from './feet';
import { CETRO_LUZ_ALBA } from './weapon';

export const PRIEST_LEGENDARY_SET: EquipmentItem[] = [
    MITRA_VIDA_RADIANT,
    HABITO_SANTIFICADO,
    GUANTES_BENDICION,
    FAJA_FE_INQUEBRANTABLE,
    SANDALIAS_PEREGRINO,
    CETRO_LUZ_ALBA,
];
