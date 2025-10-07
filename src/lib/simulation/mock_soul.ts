"use client";
import { useEffect } from "react";

export function useMockSimulation(setSnapshot: (s: any) => void) {
  useEffect(() => {
    let HP = { current: 100, max: 100 };
    let MP = { current: 100, max: 100 };
    let EXP_Life = { level: 1, current: 0, required: 100 };
    let EXP_Job = { level: 1, current: 0, required: 100 };

    const interval = setInterval(() => {
      const gainLife = Math.random() * 3;
      const gainJob = Math.random() * 2;

      EXP_Life.current += gainLife;
      EXP_Job.current += gainJob;

      // Subida de nivel
      if (EXP_Life.current >= EXP_Life.required) {
        EXP_Life.current = 0;
        EXP_Life.level++;
      }
      if (EXP_Job.current >= EXP_Job.required) {
        EXP_Job.current = 0;
        EXP_Job.level++;
      }

      setSnapshot({
        HP,
        MP,
        EXP_Life,
        EXP_Job,
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [setSnapshot]);
}
