/**
 * @fileoverview Este grimorio ha sido purgado y su poder transferido a la nueva
 * estructura de la Biblioteca Elemental (base, plus, plus_plus)
 * para una mayor modularidad y organización.
 */

import type { Habilidad } from '@/lib/types';
import { IGNIS } from './base/pyro';
import { IGNIS_PRO } from './plus/pyro_plus';
import { IGNIS_MAX } from './plus_plus/pyro_plus_plus';


export const ALL_FIRE_SPELLS: Habilidad[] = [IGNIS, IGNIS_PRO, IGNIS_MAX];
