
"use client";
import { useState, useEffect, useRef } from "react";

type Hero = { id: number; name: string; hp: number; mp: number; exp: number; level: number };
type Enemy = { id: number; name: string; hp: number; mp?: number; exp?: number; level?: number };
type FloatNumber = { id: number; value: number; type: "damage" | "magic" | "heal"; x: number; y: number };

export default function BattleArenaFinal() {
  const [heroes, setHeroes] = useState<Hero[]>([
    { id: 1, name: "Hero 1", hp: 100, mp: 50, exp: 0, level: 1 },
    { id: 2, name: "Hero 2", hp: 120, mp: 30, exp: 0, level: 1 },
  ]);
  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, name: "Enemy 1", hp: 80, mp: 20 },
    { id: 2, name: "Enemy 2", hp: 60, mp: 15 },
  ]);
  const [selectedEnemy, setSelectedEnemy] = useState<number | null>(null);
  const [activeHeroId, setActiveHeroId] = useState<number | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [floats, setFloats] = useState<FloatNumber[]>([]);
  const [expGain, setExpGain] = useState<number>(0);
  const [victory, setVictory] = useState(false);
  let floatIdCounter = 0;
  const menuRef = useRef<HTMLDivElement>(null);

  // Detect click fuera del menú
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuVisible && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuVisible(false);
        setActiveHeroId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuVisible]);

  // Función de ataque / AOE
  const attack = (
    heroId: number,
    type: "physical" | "magic" | "heal",
    aoe: boolean = false
  ) => {
    if (victory) return;

    const targets = aoe
      ? enemies.filter((e) => e.hp > 0)
      : enemies.filter((e) => e.id === selectedEnemy && e.hp > 0);

    if (!aoe && targets.length === 0) return; // No atacar si no hay objetivo seleccionado para single target

    targets.forEach((target) => {
      let value = 0;
      switch (type) {
        case "physical": value = Math.floor(Math.random() * 20) + 5; break;
        case "magic": value = Math.floor(Math.random() * 25) + 10; break;
        case "heal": value = Math.floor(Math.random() * 15) + 5; break;
      }

      const newEnemies = enemies.map((e) =>
        e.id === target.id
          ? { ...e, hp: type === "heal" ? e.hp + value : Math.max(e.hp - value, 0) }
          : e
      );
      setEnemies(newEnemies);

      const enemyElement = document.getElementById(`enemy-${target.id}`);
      const rect = enemyElement?.getBoundingClientRect();
      setFloats((prev) => [
        ...prev,
        {
          id: floatIdCounter++,
          value,
          type: type === "physical" ? "damage" : "magic",
          x: rect ? rect.left : 100,
          y: rect ? rect.top : 100,
        },
      ]);
      setTimeout(() => {
        setFloats((prev) => prev.filter((f) => f.id !== floatIdCounter - 1));
      }, 1000);

      if (type !== "heal") setExpGain((prev) => prev + Math.floor(Math.random() * 10) + 5);

      if (newEnemies.every((e) => e.hp <= 0)) {
        setVictory(true);
      }
    });

    // Cerrar menú después de acción
    setMenuVisible(false);
    setActiveHeroId(null);
  };

  const continueBattle = () => {
    setVictory(false);
    setEnemies([
      { id: 1, name: "Enemy 1", hp: 80, mp: 20 },
      { id: 2, name: "Enemy 2", hp: 60, mp: 15 },
    ]);
    setExpGain(0);
  };

  return (
    <div className="battle-arena p-2 bg-gray-900 text-white min-h-screen flex flex-col items-center">
      <h2 className="text-xl mb-4 text-center">BattleArena – Final Responsive</h2>

      {!victory && (
        <div className="battle-field flex flex-col w-full h-full gap-4 sm:flex-row sm:justify-between">
          {/* Héroes */}
          <div className="heroes flex flex-wrap justify-center gap-2 sm:flex-col sm:w-1/4">
            {heroes.map((hero) => (
              <div
                key={hero.id}
                className="hero relative p-2 bg-gray-800 rounded w-20 sm:w-full cursor-pointer"
                onClick={() => { setActiveHeroId(hero.id); setMenuVisible(true); }}
              >
                <div className="hero-name text-center text-xs">{hero.name} (Lv {hero.level})</div>
                <div className="hero-stats text-xs mt-1">
                  <div>HP: {hero.hp}</div>
                  <div>MP: {hero.mp}</div>
                  <div>EXP: {hero.exp}/100</div>
                </div>

                {/* Menú modal contextual */}
                {menuVisible && activeHeroId === hero.id && (
                  <div ref={menuRef} className="absolute z-50 top-0 left-full ml-1 p-1 bg-gray-700 rounded shadow-md flex flex-col gap-1 text-xs">
                    <button onClick={() => attack(hero.id, "physical")}>Ataque</button>
                    <button onClick={() => attack(hero.id, "magic", true)}>Magia AOE</button>
                    <button onClick={() => attack(hero.id, "heal")}>Cura</button>
                    <button onClick={() => attack(hero.id, "physical")}>Ultimate</button>
                    <button onClick={() => attack(hero.id, "physical")}>Objeto</button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Espacio central */}
          <div className="battle-center flex-1"></div>

          {/* Enemigos */}
          <div className="enemies flex flex-wrap justify-center gap-2 sm:flex-col sm:w-1/4">
            {enemies.map((enemy) => (
              <div
                key={enemy.id}
                id={`enemy-${enemy.id}`}
                className={`enemy p-2 rounded w-20 sm:w-full text-center cursor-pointer ${
                  selectedEnemy === enemy.id ? "bg-red-700" : "bg-gray-800"
                }`}
                onClick={() => setSelectedEnemy(enemy.id)}
              >
                <div className="enemy-name text-xs">{enemy.name}</div>
                <div className="enemy-stats text-xs mt-1">
                  <div>HP: {enemy.hp}</div>
                  <div>MP: {enemy.mp ?? 0}</div>
                  <div>EXP: {enemy.exp ?? 0}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {victory && (
        <div className="victory-screen absolute top-0 left-0 w-full h-full bg-black bg-opacity-80 flex flex-col items-center justify-center text-white p-4">
          <h2 className="text-3xl mb-4 text-center">¡Victoria!</h2>
          <div className="mb-2 text-center">EXP ganada: {expGain}</div>
          {heroes.map((hero) => (
            <div key={hero.id} className="text-center text-xs">Nivel previo: {hero.level} → Nuevo Nivel: {hero.level + 1}</div>
          ))}
          <button onClick={continueBattle} className="mt-4 bg-green-500 px-4 py-2 rounded text-sm">Continuar</button>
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
        @keyframes floatUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-50px); opacity: 0; } }
        @keyframes spark { 0%, 100% { opacity: 0; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-3px); } }
        .animate-spark { animation: spark 0.5s infinite; }

        @media (max-width: 640px) {
          .battle-field { flex-direction: column-reverse; } /* héroes arriba, enemigos abajo */
        }
      `}</style>
    </div>
  );
}
