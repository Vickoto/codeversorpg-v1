/**
 * @fileOverview Define los planos para los golems de montaña.
 */

import type { Enemy } from '@/lib/types';
import { FRAGMENTO_MEDALLA_MONTANA } from '../../items/mission';

export const MOUNTAIN_GOLEM: Enemy = {
    id: 'monster-mountain-golem',
    name: 'Golem de Montaña',
    enemyType: 'Elemental',
    enemyMood: 'Lento y poderoso',
    specialCharacteristics: [
        'Inmune a ataques físicos débiles.',
        'Defensa extremadamente alta.',
        'Vulnerable a ataques contundentes o mágicos.'
    ],
    suggestedStrategy: 'No malgastes ataques débiles. Usa tus habilidades más potentes para romper su dura piel de roca.',
    hp: 120,
    maxHp: 120,
    avatarUrl: 'https://picsum.photos/seed/mountaingolem/400/400',
    imageHint: 'rock monster',
    battleRewards: {
        xpGained: 20,
        xpJobGained: 15,
        codexGained: 15,
        loot: []
    }
};

export const MOUNTAIN_GOLEM_GUARDIAN: Enemy = {
    id: 'boss-mountain-golem-guardian',
    name: 'Golem Guardián de la Cumbre',
    enemyType: 'Jefe de Zona',
    enemyMood: 'Vigilante eterno',
    specialCharacteristics: [
        'Puede crear un escudo de rocas que lo hace invulnerable por un turno.',
        'Ataque de terremoto que golpea a todos.',
        'Su poder aumenta a medida que pierde vida.'
    ],
    suggestedStrategy: 'Conserva tu energía. No ataques cuando el escudo esté activo. Prepárate para recibir daño de área y acaba con él rápidamente cuando su vida sea baja.',
    hp: 400,
    maxHp: 400,
    avatarUrl: 'https://picsum.photos/seed/golemguardian/400/400',
    imageHint: 'giant rock monster',
    battleRewards: {
        xpGained: 80,
        xpJobGained: 50,
        codexGained: 40,
        loot: [
            FRAGMENTO_MEDALLA_MONTANA
        ]
    }
};
