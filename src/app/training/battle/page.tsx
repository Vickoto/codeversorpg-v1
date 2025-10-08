"use client";
import { useState, useEffect, useRef } from "react";

type Hero = { id: number; name: string; hp: number; mp: number; exp: number; level: number };
type Enemy = { id: number; name: string; hp: number; mp?: number; exp?: number; level?: number };
type FloatNumber = { id: number; value: number; type: "damage" | "magic" | "heal"; x: number; y: number };

export default function BattleArenaFinalDarkGlow() {
  const [heroes, setHeroes] = useState<Hero[]>([
    { id: 1, name: "Hero 1", hp: 100, mp: 50, exp: 0, level: 1 },
    { id: 2, name: "Hero 2", hp: 120, mp: 30, exp: 0, level: 1 },
    { id: 3, name: "Hero 3", hp: 90, mp: 40, exp: 0, level: 1 },
  ]);

  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, name: "Enemy 1", hp: 80, mp: 20 },
    { id: 2, name: "Enemy 2", hp: 60, mp: 15 },
    { id: 3, name: "Enemy 3", hp: 70, mp: 25 },
  ]);

  const [selectedEnemy, setSelectedEnemy] = useState<number | null>(null);
  const [activeHeroId, setActiveHeroId] = useState<number | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [floats, setFloats] = useState<FloatNumber[]>([]);
  const [expGain, setExpGain] = useState<number>(0);
  const [victory, setVictory] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Click fuera del menú contextual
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
  const attack = (heroId: number, type: "physical" | "magic" | "heal", aoe: boolean = false) => {
    if (victory) return;

    const targets = aoe
      ? enemies.filter((e) => e.hp > 0)
      : enemies.filter((e) => e.id === selectedEnemy && e.hp > 0);

    targets.forEach((target) => {
      let value = 0;
      switch (type) {
        case "physical": value = Math.floor(Math.random() * 20) + 5; break;
        case "magic": value = Math.floor(Math.random() * 25) + 10; break;
        case "heal": value = Math.floor(Math.random() * 15) + 5; break;
      }

      setEnemies((prev) =>
        prev.map((e) =>
          e.id === target.id
            ? { ...e, hp: type === "heal" ? e.hp + value : Math.max(e.hp - value, 0) }
            : e
        )
      );

      const enemyElement = document.getElementById(`enemy-${target.id}`);
      const rect = enemyElement?.getBoundingClientRect();
      const floatId = Date.now() + Math.random();
      setFloats((prev) => [
        ...prev,
        {
          id: floatId,
          value,
          type: type === "physical" ? "damage" : (type === "magic" ? "magic" : "heal"),
          x: rect ? rect.left + rect.width / 2 : 100,
          y: rect ? rect.top + rect.height / 2 : 100,
        },
      ]);

      setTimeout(() => {
        setFloats((prev) => prev.filter((f) => f.id !== floatId));
      }, 1500); // animación más lenta para notar el daño

      if (type !== "heal") setExpGain((prev) => prev + Math.floor(Math.random() * 10) + 5);
    });

    setTimeout(() => {
      const allEnemiesDefeated = enemies.every((e) => {
        const targetInNewState = enemies.find(ne => ne.id === e.id);
        const hp = targetInNewState ? targetInNewState.hp : e.hp;
        // Check if damage has been applied in this turn
        const dealtDamage = targets.find(t => t.id === e.id);
        if (dealtDamage) {
            let value = 0;
            switch (type) {
                case "physical": value = Math.floor(Math.random() * 20) + 5; break;
                case "magic": value = Math.floor(Math.random() * 25) + 10; break;
                case "heal": value = Math.floor(Math.random() * 15) + 5; break;
            }
            return (hp-value) <= 0;
        }
        return hp <= 0;
      });
      if(allEnemiesDefeated) {
          setVictory(true)
      };
    }, 50);

    setMenuVisible(false);
    setActiveHeroId(null);
  };

  const continueBattle = () => {
    setVictory(false);
    setEnemies([
      { id: 1, name: "Enemy 1", hp: 80, mp: 20 },
      { id: 2, name: "Enemy 2", hp: 60, mp: 15 },
      { id: 3, name: "Enemy 3", hp: 70, mp: 25 },
    ]);
    setExpGain(0);
  };

  return (
    <div className="battle-arena p-2 bg-gray-900 text-white min-h-screen flex flex-col items-center justify-between">
      <h2 className="text-xl mb-4 text-center">BattleArena – Dark Glow</h2>

      {!victory && (
        <div className="battle-field relative flex flex-col w-full h-full">
          {/* Enemigos arriba en móvil, derecha en PC */}
          <div className="enemies flex justify-center gap-2 sm:flex-col sm:w-1/4 sm:order-1 sm:justify-start sm:items-end">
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

          <div className="battle-center flex-1"></div>

          {/* Héroes abajo en móvil, izquierda en PC */}
          <div className="heroes flex justify-center gap-2 sm:flex-col sm:w-1/4 sm:order-2 sm:justify-start sm:items-start">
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
          className={`absolute ${
            f.type === "damage" ? "float-damage" : f.type === "magic" ? "float-magic" : "float-heal"
          }`}
          style={{ left: f.x, top: f.y }}
        >
          {f.type === "heal" ? `+${f.value}` : f.value}
        </div>
      ))}

      <style jsx>{`
        @keyframes floatUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-50px); opacity: 0; } }
        @keyframes glow { 0% { text-shadow: 0 0 5px #fff, 0 0 10px currentColor; } 100% { text-shadow: 0 0 15px #fff, 0 0 20px currentColor; } }

        .float-damage { color: #aa1111; text-shadow: 0 0 5px #ff5555, 0 0 10px #cc3333, 0 0 15px #aa1111; font-weight: bold; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; }
        .float-magic { color: #5511aa; text-shadow: 0 0 5px #8855ff, 0 0 10px #7733cc, 0 0 15px #5511aa; font-weight: bold; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; }
        .float-heal { color: #11aa11; text-shadow: 0 0 5px #55ff55, 0 0 10px #33cc33, 0 0 15px #11aa11; font-weight: bold; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; }

        @media (max-width: 640px) {
          .battle-field { flex-direction: column; justify-content: space-between; height: 100%; }
          .enemies { order: 1; }
          .heroes { order: 2; }
        }

        @media (min-width: 641px) {
          .battle-field { flex-direction: row; justify-content: space-between; height: 100%; }
          .enemies { flex-direction: column; gap: 1rem; }
          .heroes { flex-direction: column; gap: 1rem; }
        }
      `}</style>
    </div>
  );
}
