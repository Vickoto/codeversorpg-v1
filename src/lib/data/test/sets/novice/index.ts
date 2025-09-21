/**
 * @fileOverview Exporta los conjuntos de equipo de prueba para la clase Novato.
 */

import type { EquipmentItem } from '@/lib/types';
import { STALWART_RECRUIT_SET } from './stalwart_recruit_set';
import { VANGUARD_RECRUIT_SET } from './vanguard_recruit_set';

export const NOVICE_SETS: { name: string, items: EquipmentItem[] }[] = [
    {
        name: 'Set de Vanguardista (DPS)',
        items: VANGUARD_RECRUIT_SET
    },
    {
        name: 'Set de Baluarte (Tanque)',
        items: STALWART_RECRUIT_SET
    }
];
