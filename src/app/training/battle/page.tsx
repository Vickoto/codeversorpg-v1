"use client";
import { useState } from "react";

// Tipos básicos
type Hero = { id: number; name: string; hp: number; mp: number; exp: number };
type Enemy = { id: number; name: string; hp: number };

type FloatNumber = { id: number; value: number; type: "damage" | "magic" | "heal"; x: number; y: number };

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

  // Números flotantes
  const [floats, setFloats] = useState<FloatNumber[]>([]);
  let floatIdCounter = 0;

  // Función de ataque de prueba
  const attack = (heroId: number, type: "physical" | "magic" | "heal") => {
    if (!selectedEnemy) return;

    let value = 0;
    switch (type) {
      case "physical":
        value = Math.floor(Math.random() * 20) + 5;
        break;
      case "magic":
        value = Math.floor(Math.random() * 25) + 10;
        break;
      case "heal":
        value = Math.floor(Math.random() * 15) + 5;
        break;
    }

    // Aplicar efecto
    setEnemies((prev) =>
      prev.map((e) =>
        e.id === selectedEnemy
          ? { ...e, hp: type === "heal" ? e.hp + value : e.hp - value }
          : e
      )
    );

    // Crear número flotante
    const enemyElement = document.getElementById(`enemy-${selectedEnemy}`);
    let rect = enemyElement?.getBoundingClientRect();
    setFloats((prev) => [
      ...prev,
      {
        id: floatIdCounter++,
        value,
        type: type === "physical" ? "damage" : type === "magic" ? "magic" : "heal",
        x: rect ? rect.left + rect.width / 2 : 100,
        y: rect ? rect.top : 100,
      },
    ]);

    // Eliminar número flotante tras animación
    setTimeout(() => {
      setFloats((prev) => prev.filter((f) => f.id !== floatIdCounter - 1));
    }, 1000);
  };

  return (
    <div className="battle-arena p-4 bg-gray-900 text-white min-h-screen">
      <h2 className="text-xl mb-4">BattleArena – Ventana de prueba con Skills</h2>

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
            {/* Botones de skills de prueba */}
            <div className="mt-2 flex gap-2">
              <button onClick={() => attack(hero.id, "physical")} className="bg-red-500 px-2 rounded">
                Ataque
              </button>
              <button onClick={() => attack(hero.id, "magic")} className="bg-blue-500 px-2 rounded">
                Magia
              </button>
              <button onClick={() => attack(hero.id, "heal")} className="bg-green-500 px-2 rounded">
                Cura
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Enemigos */}
      <div className="enemies flex gap-4">
        {enemies.map((enemy) => (
          <div
            key={enemy.id}
            id={`enemy-${enemy.id}`}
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

      {/* Números flotantes */}
      {floats.map((f) => (
        <div
          key={f.id}
          className={`absolute font-bold ${
            f.type === "damage" ? "text-red-500" : f.type === "magic" ? "text-purple-400" : "text-green-400"
          }`}
          style={{
            left: f.x,
            top: f.y,
            animation: "floatUp 1s ease-out",
            transform: 'translateX(-50%)',
          }}
        >
          {f.type === "heal" ? `+${f.value}` : f.value}
        </div>
      ))}

      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translate(-50%, 0);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
