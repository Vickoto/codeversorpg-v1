
/**
 * @fileOverview Papiro de Almas.
 * Unifica la exportación de todas las almas de prueba para simplificar su uso.
 */
import type { Personaje } from '@/lib/types';
import { NOVICE_SOUL } from './novice_soul';
import { WARRIOR_SOUL } from './warrior_soul';
import { MAGE_SOUL } from './mage_soul';
import { PRIEST_SOUL } from './priest_soul';
import { RANGER_SOUL } from './ranger_soul';
import { ASSASSIN_SOUL } from './assassin_soul';


export const SOULS: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL,
    'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL,
    'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL,
    'codex-assassin-test': ASSASSIN_SOUL,
};
