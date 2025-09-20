/**
 * @fileOverview Define el plano para el monstruo Rey Slime de Sintaxis.
 */

import type { Enemy } from '@/lib/types';
import { FRAGMENTO_MEDALLA_CAMPO } from '../../items/mission';
import { POCION_CURACION_PEQUENA } from '../../items/consumables';

export const SYNTAX_SLIME_KING: Enemy = {
    id: 'boss-syntax-slime-king',
    name: 'Rey Slime de Sintaxis',
    enemyType: 'Jefe de Zona',
    enemyMood: 'Burbujeante y Agresivo',
    specialCharacteristics: [
        'Hecho de código gelatinoso.',
        'Puede dividir su atención.',
        'Vulnerable a los ataques de tipo "Refactorización".'
    ],
    suggestedStrategy: 'Es lento, pero sus ataques de área pueden ser peligrosos. Concéntrate en ataques individuales y potentes para reducir su masa antes de que te abrume.',
    hp: 150,
    maxHp: 150,
    avatarUrl: 'https://picsum.photos/seed/slimeking/400/400',
    imageHint: 'green slime monster',
    battleRewards: {
        xpGained: 40,
        xpJobGained: 25,
        codexGained: 20,
        loot: [
            FRAGMENTO_MEDALLA_CAMPO,
            {...POCION_CURACION_PEQUENA, cantidad: 1}
        ]
    }
};
