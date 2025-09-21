/**
 * @fileOverview Exporta el conjunto legendario completo del Asesino.
 */

import type { EquipmentItem } from '@/lib/types';
import { CAPUCHA_NOCHE_ETERNA } from './helmet';
import { CORAZA_SOMBRA_FUGAS } from './chest';
import { GUANTES_CARICIA_LETAL } from './gloves';
import { CALZAS_PASO_FANTASMAL } from './legs';
import { BOTAS_SENDERO_OCULTO } from './feet';
import { DAGAS_SILENCIO } from './weapon';

export const ASSASSIN_LEGENDARY_SET: EquipmentItem[] = [
    CAPUCHA_NOCHE_ETERNA,
    CORAZA_SOMBRA_FUGAS,
    GUANTES_CARICIA_LETAL,
    CALZAS_PASO_FANTASMAL,
    BOTAS_SENDERO_OCULTO,
    DAGAS_SILENCIO,
];
