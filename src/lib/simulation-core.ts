import { deepCopy } from "@/lib/utils";

export type Stats = {
  hp: number;
  mp: number;
  expLife: number;
  expJob: number;
  levelLife: number;
  levelJob: number;
};

let snapshot: Stats = {
  hp: 100,
  mp: 100,
  expLife: 0,
  expJob: 0,
  levelLife: 1,
  levelJob: 1,
};

const listeners: ((s: Stats) => void)[] = [];

export function getSnapshot(): Stats {
  return deepCopy(snapshot);
}

export function subscribe(callback: (s: Stats) => void) {
  listeners.push(callback);
  return () => {
    const i = listeners.indexOf(callback);
    if (i !== -1) listeners.splice(i, 1);
  };
}

export function tickSimulation() {
  const gainLife = Math.random() * 2;
  const gainJob = Math.random() * 1.2;

  snapshot.expLife += gainLife;
  snapshot.expJob += gainJob;

  if (snapshot.expLife >= 100) {
    snapshot.expLife = 0;
    snapshot.levelLife += 1;
  }
  if (snapshot.expJob >= 100) {
    snapshot.expJob = 0;
    snapshot.levelJob += 1;
  }

  listeners.forEach((cb) => cb(getSnapshot()));
}
