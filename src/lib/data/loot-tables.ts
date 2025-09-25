/**
 * @fileOverview Papiro de Tablas de Botín.
 * Contiene todas las definiciones de botines específicos para pruebas y eventos,
 * rompiendo las dependencias circulares.
 */

import type { BattleRewards } from '@/lib/types';
import { NOVICE_DAGGER } from './items/equipment';

export const INVISIBLE_DUMMY_LOOT: BattleRewards = {
    xpGained: 10,
    xpJobGained: 15,
    codexGained: 250,
    loot: [
        { ...NOVICE_DAGGER, cantidad: 1 }
    ],
    masteryXpGains: [
        { skillId: 'skill-mage-fire-1', xp: 5 } // 5 XP de Maestría para Piro
    ]
};
