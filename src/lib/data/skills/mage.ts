/**
 * @fileOverview Grimorio de Habilidades del Mago (Producción - Post-Refundación).
 * Se ensamblan las habilidades desde la nueva Biblioteca Elemental.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_FIRE_BASE_SPELLS } from '@/lib/data/skills/mage/elements/fire/base';
import { ALL_FIRE_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/fire/plus';
import { ALL_FIRE_PLUS_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/fire/plus_plus';
import { LLUVIA_DE_METEOROS } from '@/lib/data/skills/mage/elements/fire/plus_plus/meteor_shower';
import { ALL_FIRE_PASSIVES } from '@/lib/data/skills/mage/elements/fire/passives';
import { ALL_ICE_BASE_SPELLS } from '@/lib/data/skills/mage/elements/ice/base';
import { ALL_ICE_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/ice/plus';
import { ALL_ICE_PLUS_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/ice/plus_plus';
import { ALL_ICE_PASSIVES } from '@/lib/data/skills/mage/elements/ice/passives';
import { ALL_LIGHTNING_BASE_SPELLS } from '@/lib/data/skills/mage/elements/lightning/base';
import { ALL_LIGHTNING_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/lightning/plus';
import { ALL_LIGHTNING_PLUS_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/lightning/plus_plus';
import { ALL_LIGHTNING_PASSIVES } from '@/lib/data/skills/mage/elements/lightning/passives';
import { ALL_WIND_BASE_SPELLS } from '@/lib/data/skills/mage/elements/wind/base';
import { ALL_WIND_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/wind/plus';
import { ALL_WIND_PLUS_PLUS_SPELLS } from '@/lib/data/skills/mage/elements/wind/plus_plus';
import { ALL_WIND_PASSIVES } from '@/lib/data/skills/mage/elements/wind/passives';
import { ALL_ARCANE_PASSIVES } from '@/lib/data/skills/mage/elements/arcane/passives';

// A medida que añadamos elementos, los importaremos y uniremos aquí.
export const ALL_MAGE_SKILLS: Habilidad[] = [
    ...ALL_FIRE_BASE_SPELLS,
    ...ALL_FIRE_PLUS_SPELLS,
    ...ALL_FIRE_PLUS_PLUS_SPELLS,
    LLUVIA_DE_METEOROS,
    ...ALL_FIRE_PASSIVES,
    ...ALL_ICE_BASE_SPELLS,
    ...ALL_ICE_PLUS_SPELLS,
    ...ALL_ICE_PLUS_PLUS_SPELLS,
    ...ALL_ICE_PASSIVES,
    ...ALL_LIGHTNING_BASE_SPELLS,
    ...ALL_LIGHTNING_PLUS_SPELLS,
    ...ALL_LIGHTNING_PLUS_PLUS_SPELLS,
    ...ALL_LIGHTNING_PASSIVES,
    ...ALL_WIND_BASE_SPELLS,
    ...ALL_WIND_PLUS_SPELLS,
    ...ALL_WIND_PLUS_PLUS_SPELLS,
    ...ALL_WIND_PASSIVES,
    ...ALL_ARCANE_PASSIVES,
];

// Aquí definiremos las elecciones que el jugador tiene en cada nivel de Job.
export const MAGE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [ALL_FIRE_BASE_SPELLS.find(s => s.id === 'skill-mage-fire-1')!, ALL_FIRE_PASSIVES[0]], // Elección entre Ignis() y Esencia de Fuego
    3: [ALL_ICE_BASE_SPELLS[0], ALL_ICE_PASSIVES.find(p => p.id === 'skill-mage-ice-passive-1')!], // Elección entre Glacies() y Conocimiento Arcano (pasiva normal)
    5: [ALL_LIGHTNING_BASE_SPELLS[0], ALL_LIGHTNING_PASSIVES[0]], // Elección entre Tonitrus() y Maestría Voltaica
    7: [ALL_WIND_BASE_SPELLS[0], ALL_ICE_PASSIVES.find(p => p.id === 'skill-mage-ice-barrier')!], // Elección entre Aura() y la Barrera de Hielo
    9: [ALL_FIRE_BASE_SPELLS.find(s => s.id === 'skill-mage-fire-aoe-1')!, ALL_WIND_PASSIVES[0]], // Elección entre Muro de Fuego y Filo del Tifón
    10: [LLUVIA_DE_METEOROS, ALL_ARCANE_PASSIVES[0]], // Elección entre Lluvia de Meteoros y Conocimiento Arcano (ULTIMATE)
};
