/**
 * @fileOverview Tarjeta de Identidad del Combatiente con Porte Dinámico.
 * El tamaño de la tarjeta y el avatar se ajustan según el número de miembros en el grupo.
 */
import React from 'react';
import type { Character } from './types';
import { MountedCreature } from '../mounted/MountedCreature';

interface CharacterCardProps {
  character: Character;
  groupSize: number;
}

const CharacterCard = ({ character, groupSize }: CharacterCardProps) => {
  const { emoji, name, role, hp, maxHp, mp, maxMp, energy, maxEnergy, mountedCreatureSprite } = character;

  // Lógica de Porte Dinámico
  const baseWidth = 160; // w-40
  const scaleFactor = Math.max(0.6, 1 - (groupSize - 1) * 0.15);
  const dynamicWidth = baseWidth * scaleFactor;
  const emojiSize = 48 * scaleFactor;

  return (
    <div
      style={{ width: `${dynamicWidth}px` }}
      className="relative p-3 rounded-2xl bg-gray-800/70 backdrop-blur-md text-center text-white shadow-lg border border-gray-700 transition-all duration-300"
    >
      {mountedCreatureSprite && <MountedCreature spriteUrl={mountedCreatureSprite} />}
      <div style={{ fontSize: `${emojiSize}px` }} className="mb-1 leading-none">{emoji}</div>
      <div className="font-semibold truncate">{name}</div>
      <div className="text-xs text-gray-400">{role}</div>

      {/* HP */}
      <div className="mt-2 text-xs">❤️ {hp}/{maxHp}</div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full transition-[width] duration-500"
          style={{ width: `${(hp / maxHp) * 100}%` }}
        />
      </div>

      {/* MP */}
      {mp !== undefined && maxMp !== undefined && (
        <>
          <div className="mt-1 text-xs">💧 {mp}/{maxMp}</div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-[width] duration-500"
              style={{ width: `${(mp / maxMp) * 100}%` }}
            />
          </div>
        </>
      )}

      {/* ENERGY */}
      {energy !== undefined && maxEnergy !== undefined && (
        <>
          <div className="mt-1 text-xs">⚡ {energy}/{maxEnergy}</div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-yellow-400 h-2 rounded-full transition-[width] duration-500"
              style={{ width: `${(energy / maxEnergy) * 100}%` }}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default CharacterCard;
