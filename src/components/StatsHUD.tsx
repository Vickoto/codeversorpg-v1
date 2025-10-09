"use client";
import React from "react";
import CharacterCard from "./CharacterCard";

interface CharacterData {
  id: string;
  emoji: string;
  name: string;
  role: string;
  hp: number;
  maxHp: number;
  mp?: number;
  maxMp?: number;
  energy?: number;
  maxEnergy?: number;
}

interface StatsHUDProps {
  heroes: CharacterData[];
  enemies: CharacterData[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  isMobile: boolean;
}

export default function StatsHUD({ heroes, enemies, selectedId, onSelect, isMobile }: StatsHUDProps) {
  return (
    <>
      {/* Enemigos arriba */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 flex gap-4 z-30">
        {enemies.map(e => (
          <CharacterCard key={e.id} {...e} selected={selectedId === e.id} onClick={() => onSelect?.(e.id)} />
        ))}
      </div>

      {/* Héroes abajo */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-4 z-30 flex-wrap justify-center">
        {heroes.map(h => (
          <CharacterCard key={h.id} {...h} selected={selectedId === h.id} onClick={() => onSelect?.(h.id)} />
        ))}
      </div>
    </>
  );
}
