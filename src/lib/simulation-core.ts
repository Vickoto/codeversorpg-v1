import { deepCopy } from "@/lib/utils";

export type Stats = {
  levelVida: number;
  levelAlma: number;
  expVida: number;
  expAlma: number;
  expMaxVida: number;
  expMaxAlma: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  cycle: number;
};

let snapshot: Stats = {
  levelVida: 1,
  levelAlma: 1,
  expVida: 0,
  expAlma: 0,
  expMaxVida: 100,
  expMaxAlma: 100,
  hp: 100,
  maxHp: 100,
  mp: 50,
  maxMp: 50,
  cycle: 0,
};

let listeners: ((s: Stats) => void)[] = [];

export function getSnapshot(): Stats {
  return deepCopy(snapshot);
}

export function subscribe(callback: (s: Stats) => void) {
  listeners.push(callback);
  callback(getSnapshot());
  return () => {
    listeners = listeners.filter((cb) => cb !== callback);
  };
}

export function updateSimulation() {
  const s = deepCopy(snapshot);

  s.cycle++;

  s.expVida += Math.random() * 2.5;
  s.expAlma += Math.random() * 1.8;
  s.mp = Math.max(0, s.mp - 0.25);

  if (s.expVida >= s.expMaxVida) {
    s.levelVida++;
    s.expVida = 0;
  }
  if (s.expAlma >= s.expMaxAlma) {
    s.levelAlma++;
    s.expAlma = 0;
  }

  s.hp = Math.min(100, s.hp + Math.random() * 1.2);

  snapshot = s;
  listeners.forEach((cb) => cb(getSnapshot()));
}
