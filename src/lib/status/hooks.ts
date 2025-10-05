
// src/lib/status/hooks.ts
import { deepCopy } from "@/lib/utils/deepCopy";

export type Status = {
  id: string;
  name: string;
  duration: number; // ticks remaining
  payload?: Record<string, any>;
};

export function applyStatusEffects(entity: any, statuses: Status[] = []) {
  // Work on a clone: never mutate outside
  const e = deepCopy(entity);

  // Ensure status log exists
  e._statusLog = Array.isArray(e._statusLog) ? e._statusLog : [];

  for (const s of statuses) {
    e._statusLog.push({
      id: s.id,
      name: s.name,
      duration: s.duration,
      payload: s.payload ?? null,
      appliedAt: Date.now(),
    });

    // Placeholder: NO changes to attributes/combatStats here.
    // Future: apply buff/debuff adjustments to e before returning.
  }

  return e;
}
