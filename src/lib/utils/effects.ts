/**
 * @fileoverview Utilidad para crear efectos de combate.
 */

import { Effect, EffectType } from "@/lib/types/effects";

export function createEffect(value: number, type: EffectType, source: string, crit = false): Omit<Effect, 'id'> {
  return { value, type, source, crit };
}
