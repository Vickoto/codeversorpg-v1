"use client";
import { useState } from "react";

type Hero = { id: number; name: string; hp: number; mp: number; exp: number; level: number };
type Enemy = { id: number; name: string; hp: number };
type FloatNumber = { id: number; value: number; type: "damage" | "magic" | "heal"; x: number; y: number };

export default function BattleArenaTest() {
  const [heroes, setHeroes] = useState<Hero[]>([
    { id: 1, name: "Hero 1", hp: 100, mp: 50, exp: 0, level: 1 },
    { id: 2, name: "Hero 2", hp: 120, mp: 30, exp: 0, level: 1 },
  ]);

  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, name: "Enemy 1", hp: 80 },
    { id: 2, name: "Enemy 2", hp: 60 },
  ]);

  const [selectedEnemy, setSelectedEnemy] = useState<number | null>(null);
  const [floats, setFloats] = useState<FloatNumber[]>([]);
  const [expGain, setExpGain] = useState<number>(0);
  const [victory, setVictory] = useState<boolean>(false);
  let floatIdCounter = 0;

  const attack = (heroId: number, type: "physical" | "magic" | "heal") => {
    if (!selectedEnemy || victory) return;

    const target = enemies.find((e) => e.id === selectedEnemy);
    if (!target || target.hp <= 0) return; // Evitar atacar enemigos muertos

    let value = 0;
    switch (type) {
      case "physical": value = Math.floor(Math.random() * 20) + 5; break;
      case "magic": value = Math.floor(Math.random() * 25) + 10; break;
      case "heal": value = Math.floor(Math.random() * 15) + 5; break;
    }

    // Aplicar daño y limitar HP a 0
    const newEnemies = enemies.map((e) =>
      e.id === selectedEnemy
        ? { ...e, hp: type === "heal" ? e.hp + value : Math.max(e.hp - value, 0) }
        : e
    );
    setEnemies(newEnemies);

    // Crear número flotante
    const enemyElement = document.getElementById(`enemy-${selectedEnemy}`);
    const rect = enemyElement?.getBoundingClientRect();
    setFloats((prev) => [
      ...prev,
      {
        id: floatIdCounter++,
        value,
        type: type === "physical" ? "damage" : type === "magic" ? "magic" : "heal",
        x: rect ? rect.left : 100,
        y: rect ? rect.top : 100,
      },
    ]);
    setTimeout(() => {
      setFloats((prev) => prev.filter((f) => f.id !== floatIdCounter - 1));
    }, 1000);

    // EXP gain placeholder
    if (type !== "heal") setExpGain((prev) => prev + Math.floor(Math.random() * 10) + 5);

    // Verificar victoria correctamente: todos los enemigos
    if (newEnemies.every((e) => e.hp <= 0)) {
      setVictory(true);
    }
  };

  const continueBattle = () => {
    // Reiniciar ventana de prueba o cerrar VictoryScreen
    setVictory(false);
    setEnemies([
      { id: 1, name: "Enemy 1", hp: 80 },
      { id: 2, name: "Enemy 2", hp: 60 },
    ]);
    setExpGain(0);
  };

  return (
    <div className="battle-arena p-4 bg-gray-900 text-white min-h-screen relative">
      <h2 className="text-xl mb-4">BattleArena – Prueba Completa</h2>

      {!victory && (
        <>
          {/* Héroes */}
          <div className="heroes flex gap-4 mb-6">
            {heroes.map((hero) => (
              <div key={hero.id} className="hero p-2 bg-gray-800 rounded relative">
                <div className="hero-name">{hero.name} (Lv {hero.level})</div>
                <div className="hero-stats mt-2">
                  <div>HP: {hero.hp}</div>
                  <div>MP: {hero.mp}</div>
                  <div>EXP: {hero.exp} / 100</div>
                </div>
                <div className="mt-2 flex gap-2">
                  <button onClick={() => attack(hero.id, "physical")} className="bg-red-500 px-2 rounded">Ataque</button>
                  <button onClick={() => attack(hero.id, "magic")} className="bg-blue-500 px-2 rounded">Magia</button>
                  <button onClick={() => attack(hero.id, "heal")} className="bg-green-500 px-2 rounded">Cura</button>
                </div>

                <div className="exp-bar mt-2 w-full bg-gray-700 h-2 rounded overflow-hidden relative">
                  <div className="bg-yellow-400 h-2" style={{ width: `${(expGain % 100)}%`, transition: "width 0.5s" }}></div>
                  <div className="absolute h-2 w-1 bg-white animate-spark" style={{ left: `${(expGain % 100)}%` }}></div>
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

          {selectedEnemy && <div className="mt-4">Objetivo seleccionado: {enemies.find((e) => e.id === selectedEnemy)?.name}</div>}
        </>
      )}

      {/* VictoryScreen */}
      {victory && (
        <div className="victory-screen absolute top-0 left-0 w-full h-full bg-black bg-opacity-80 flex flex-col items-center justify-center text-white">
          <h2 className="text-3xl mb-4">¡Victoria!</h2>
          <div className="mb-2">EXP ganada: {expGain}</div>
          {heroes.map((hero) => (
            <div key={hero.id}>Nivel previo: {hero.level} → Nuevo Nivel: {hero.level + 1}</div>
          ))}
          <button onClick={continueBattle} className="mt-4 bg-green-500 px-4 py-2 rounded">Continuar</button>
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
          }}
        >
          {f.type === "heal" ? `+${f.value}` : f.value}
        </div>
      ))}

      <style jsx>{`
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-50px); opacity: 0; }
        }
        @keyframes spark {
          0%, 100% { opacity: 0; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(-3px); }
        }
        .animate-spark { animation: spark 0.5s infinite; }
      `}</style>
    </div>
  );
}
