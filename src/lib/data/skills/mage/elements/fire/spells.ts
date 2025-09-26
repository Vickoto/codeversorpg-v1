/**
 * @fileoverview Este grimorio ha sido purgado y su poder transferido a la nueva
 * estructura de la Biblioteca Elemental (base, plus, plus_plus)
 * para una mayor modularidad y organización.
 */

import type { Habilidad } from '@/lib/types';
import { PIRO } from './base/pyro';
import { PIRO_PLUS } from './plus/pyro_plus';
import { PIRO_PLUS_PLUS } from './plus_plus/pyro_plus_plus';


export const ALL_FIRE_SPELLS: Habilidad[] = [PIRO, PIRO_PLUS, PIRO_PLUS_PLUS];
