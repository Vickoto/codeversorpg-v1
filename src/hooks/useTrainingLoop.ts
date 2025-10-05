
import { useEffect, useRef, useState } from 'react';
import { deepCopy } from '../lib/utils/deepCopy';
import { recalculateStats } from '../lib/stats';
import { Personaje } from '@/lib/types';

type UseTrainingLoopOpts = {
  entity: any;
  tickMs?: number;
  onSnapshot?: (snapshot: any, tick: number) => void;
};

export function useTrainingLoop({ entity, tickMs = 500, onSnapshot }: UseTrainingLoopOpts) {
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  const entityRef = useRef(deepCopy(entity));
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    entityRef.current = deepCopy(entity);
    setTick(0);
  }, [entity]);

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      const input = deepCopy(entityRef.current);
      const updated = recalculateStats(input as Personaje);
      entityRef.current = updated;
      setTick((t) => t + 1);
      if (onSnapshot) onSnapshot(updated, tick + 1);
    }, tickMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [running, tickMs, onSnapshot, tick]);

  const step = () => {
    const input = deepCopy(entityRef.current);
    const updated = recalculateStats(input as Personaje);
    entityRef.current = updated;
    setTick((t) => t + 1);
    if (onSnapshot) onSnapshot(updated, tick + 1);
  };

  const reset = (newEntity?: any) => {
    entityRef.current = deepCopy(newEntity ?? entity);
    setTick(0);
    setRunning(false);
    if (onSnapshot) onSnapshot(entityRef.current, 0);
  };

  return { running, setRunning, tick, step, reset };
}
