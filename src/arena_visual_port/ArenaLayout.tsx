/**
 * @fileOverview El Lienzo de la Arena.
 * Renderiza la disposición visual de los combatientes y los elementos de la UI.
 * Adaptado para porte dinámico.
 */
'use client';

import React from 'react';
import CharacterCard from './CharacterCard';
import type { Character } from './types';

const ArenaLayout = ({ heroes, enemies, activeTurnId, selectedTargetId, isSelectingTarget, onTargetSelect }: {
  heroes: Character[];
  enemies: Character[];
  activeTurnId: string | null;
  selectedTargetId: string | null;
  isSelectingTarget: boolean;
  onTargetSelect: (id: string, type: 'hero' | 'enemy') => void;
}) => {
  return (
    <div className="arena-container relative w-full h-full">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {isSelectingTarget && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-40 bg-cyan-800/80 text-white p-2 rounded-lg animate-pulse">
          Selecciona un objetivo
        </div>
      )}

      {/* Héroes */}
      <div className="absolute left-5 top-1/2 -translate-y-1/2 flex flex-col gap-4">
        {heroes.map((hero) => (
          <div
            key={hero.id}
            onClick={() => onTargetSelect(hero.id, 'hero')}
            className={`transition-all duration-300 ${isSelectingTarget && hero.hp > 0 ? 'cursor-pointer ring-4 ring-cyan-400 rounded-lg' : ''} ${activeTurnId === hero.id ? 'scale-110' : ''}`}
          >
            <CharacterCard character={hero} groupSize={heroes.length} />
          </div>
        ))}
      </div>

      {/* Enemigos */}
      <div className="absolute right-5 top-1/2 -translate-y-1/2 flex flex-col gap-4">
        {enemies.map((enemy) => (
          <div
            key={enemy.id}
            onClick={() => onTargetSelect(enemy.id, 'enemy')}
            className={`transition-all duration-300 ${!isSelectingTarget ? 'cursor-pointer' : ''} ${selectedTargetId === enemy.id ? 'ring-4 ring-red-500 rounded-lg' : ''}`}
          >
            <CharacterCard character={enemy} groupSize={enemies.length} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArenaLayout;
