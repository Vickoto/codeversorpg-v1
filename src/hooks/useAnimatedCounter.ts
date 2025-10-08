
/**
 * @fileoverview Papiro de Animación Numérica.
 * Forja un hook que anima un contador de 0 a un valor objetivo,
 * con un eco sonoro opcional en cada incremento.
 */
'use client';

import { useEffect, useState } from 'react';
import { playFanfare } from '@/lib/audio/fanfare';

export function useAnimatedCounter(target: number, sound: "coin" | null = null, duration = 1500) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (target <= 0) {
      setCurrent(target);
      return;
    }
    
    let val = 0;
    const steps = 50; // Cantidad de pasos en la animación
    const increment = Math.ceil(target / steps);
    const intervalTime = duration / steps;

    const interval = setInterval(() => {
      val += increment;
      if (val >= target) {
        val = target;
        clearInterval(interval);
      }
      setCurrent(val);
      if (sound) {
        playFanfare(sound);
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [target, sound, duration]);

  return current;
}
