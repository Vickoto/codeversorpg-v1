import React from "react";

interface CharacterCardProps {
  emoji: string;
  name: string;
  role: string;
  hp: number;
  maxHp: number;
  mp?: number;
  maxMp?: number;
  energy?: number;
  maxEnergy?: number;
  selected?: boolean;
  onClick?: () => void;
}

export default function CharacterCard({
  emoji,
  name,
  role,
  hp,
  maxHp,
  mp,
  maxMp,
  energy,
  maxEnergy,
  selected,
  onClick,
}: CharacterCardProps) {
  return (
    <div
      onClick={onClick}
      className={`w-40 p-3 rounded-2xl bg-gray-800/70 backdrop-blur-md text-center text-white shadow-lg border
        ${selected ? "border-emerald-400" : "border-gray-700"}
        transition-all duration-300 cursor-pointer`}
    >
      <div className="text-4xl mb-1">{emoji}</div>
      <div className="font-semibold">{name}</div>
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
      {mp !== undefined && (
        <>
          <div className="mt-1 text-xs">💧 {mp}/{maxMp}</div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-[width] duration-500"
              style={{ width: `${(mp! / maxMp!) * 100}%` }}
            />
          </div>
        </>
      )}

      {/* ENERGY */}
      {energy !== undefined && (
        <>
          <div className="mt-1 text-xs">⚡ {energy}/{maxEnergy}</div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-yellow-400 h-2 rounded-full transition-[width] duration-500"
              style={{ width: `${(energy! / maxEnergy!) * 100}%` }}
            />
          </div>
        </>
      )}
    </div>
  );
}
