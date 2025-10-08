'use client';
import { useState } from "react";

// Tipos básicos
type Hero = { id: number; name: string; hp: number; mp: number; exp: number };
type Enemy = { id: number; name: string; hp: number };

export default function BattleArena() {
  // ✅ Héroes de prueba
  const [heroes, setHeroes] = useState<Hero[]>([
    { id: 1, name: "Hero 1", hp: 100, mp: 50, exp: 0 },
    { id: 2, name: "Hero 2", hp: 120, mp: 30, exp: 0 },
  ]);

  // ✅ Enemigos de prueba
  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, name: "Enemy 1", hp: 80 },
    { id: 2, name: "Enemy 2", hp: 60 },
  ]);

  // Estado de selección de objetivo
  const [selectedEnemy, setSelectedEnemy] = useState<number | null>(null);

  return (
    <div className="battle-arena p-4 bg-gray-900 text-white min-h-screen w-full">
      <h2 className="text-xl mb-4">BattleArena – Ventana de prueba</h2>

      {/* Héroes */}
      <div className="heroes flex gap-4 mb-6">
        {heroes.map((hero) => (
          <div key={hero.id} className="hero p-2 bg-gray-800 rounded">
            <div className="hero-name">{hero.name}</div>
            <div className="hero-stats mt-2">
              <div>HP: {hero.hp}</div>
              <div>MP: {hero.mp}</div>
              <div>EXP: {hero.exp}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Enemigos */}
      <div className="enemies flex gap-4">
        {enemies.map((enemy) => (
          <div
            key={enemy.id}
            className={`enemy p-2 rounded cursor-pointer ${
              selectedEnemy === enemy.id ? "bg-red-700" : "bg-gray-800"
            }`}
            onClick={() => setSelectedEnemy(enemy.id)}
          >
            <div className="enemy-name">{enemy.name}</div>
            <div className="enemy-hp">HP: {enemy.hp}</div>
          </div>
        ))}
      </div>

      {/* Estado de selección */}
      {selectedEnemy && (
        <div className="mt-4">
          Objetivo seleccionado: {enemies.find((e) => e.id === selectedEnemy)?.name}
        </div>
      )}
    </div>
  );
}