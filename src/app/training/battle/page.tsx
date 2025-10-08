
"use client";
import { useState, useEffect, useRef } from "react";

type Hero = { id: number; name: string; hp: number; mp: number; exp: number; level: number };
type Enemy = { id: number; name: string; hp: number; mp?: number; exp?: number; level?: number };
type FloatNumber = { id: string; value: number; type: "damage" | "magic" | "heal"; x: number; y: number };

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
  const [selectedHero, setSelectedHero] = useState<number | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [spellMenuVisible, setSpellMenuVisible] = useState(false);
  const [floats, setFloats] = useState<FloatNumber[]>([]);
  const [expGain, setExpGain] = useState(0);
  const [victory, setVictory] = useState(false);
  const [dotTimers, setDotTimers] = useState<{ [key: string]: NodeJS.Timeout[] }>({});
  const menuRef = useRef<HTMLDivElement>(null);
  const spellRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Click fuera del menú contextual
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuVisible && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuVisible(false);
        setSelectedHero(null);
      }
      if (spellMenuVisible && spellRef.current && !spellRef.current.contains(e.target as Node)) {
        setSpellMenuVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuVisible, spellMenuVisible]);

  // Función de ataque / AOE / DOT / HOT
  const applyEffect = (
    targetId: number,
    type: "physical" | "magic" | "heal",
    isDotHot: boolean = false
  ) => {
    let value = 0;
    switch (type) {
      case "physical": value = Math.floor(Math.random() * 20) + 5; break;
      case "magic": value = Math.floor(Math.random() * 25) + 10; break;
      case "heal": value = Math.floor(Math.random() * 15) + 5; break;
    }

    const id = `${targetId}-${Date.now()}-${Math.random()}`;
    const targetElement = document.getElementById(`target-${targetId}`);
    const rect = targetElement?.getBoundingClientRect();

    setFloats(prev => [
      ...prev,
      {
        id,
        value,
        type: type === "heal" ? "heal" : (type === "magic" ? "magic" : "damage"),
        x: rect ? rect.left + rect.width / 2 : 100,
        y: rect ? rect.top + rect.height / 2 : 100,
      },
    ]);

    setTimeout(() => setFloats(prev => prev.filter(f => f.id !== id)), 1500);

    if (type === "heal") {
      setHeroes(prev => prev.map(h => h.id === targetId ? { ...h, hp: h.hp + value } : h));
    } else {
      setEnemies(prev => prev.map(e => e.id === targetId ? { ...e, hp: Math.max(e.hp - value, 0) } : e));
      setExpGain(prev => prev + value);
    }

    if (isDotHot) {
      const intervalTimers: NodeJS.Timeout[] = [];
      for (let i = 1; i <= 5; i++) {
        const t = setTimeout(() => {
          if (type === "heal") {
            setHeroes(prev => prev.map(h => h.id === targetId ? { ...h, hp: h.hp + value } : h));
          } else {
            setEnemies(prev => prev.map(e => e.id === targetId ? { ...e, hp: Math.max(e.hp - value, 0) } : e));
            setExpGain(prev => prev + value);
          }
          const dotId = `${id}-tick-${i}`;
          const currentRect = document.getElementById(`target-${targetId}`)?.getBoundingClientRect();
          setFloats(prev => [
            ...prev,
            {
              id: dotId,
              value,
              type: type === "heal" ? "heal" : (type === "magic" ? "magic" : "damage"),
              x: currentRect ? currentRect.left + currentRect.width / 2 : 100,
              y: currentRect ? currentRect.top + currentRect.height / 2 : 100,
            },
          ]);
          setTimeout(() => setFloats(prev => prev.filter(f => f.id !== dotId)), 1500);
        }, i * 1000);
        intervalTimers.push(t);
      }
      setDotTimers(prev => ({ ...prev, [id]: intervalTimers }));
    }
  };

  const attack = (heroId: number, type: "physical" | "magic" | "heal", aoe: boolean = false, dotHot: boolean = false) => {
    if (victory) return;
    const targets = aoe
      ? type === "heal" ? heroes.filter(h => h.hp > 0) : enemies.filter(e => e.hp > 0)
      : type === "heal" ? heroes.filter(h => h.id === selectedHero) : enemies.filter(e => e.id === selectedEnemy);

    targets.forEach(t => applyEffect(t.id, type, dotHot));
    setMenuVisible(false);
    setSpellMenuVisible(false);
    setSelectedHero(null);
    setSelectedEnemy(null);

    setTimeout(() => {
      if (enemies.every(e => e.hp <= 0)) setVictory(true);
    }, 50);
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
    <div className="battle-arena p-2 bg-gray-900 text-white min-h-screen flex flex-col items-center">
      <h2 className="text-xl mb-3 text-center">BattleArena – DOT/HOT & Spell Selector</h2>

      {!victory && (
         <div className={`battle-field relative flex ${isMobile ? "flex-col justify-between" : "flex-row justify-between"} w-full h-[calc(100vh-100px)]`}>
          {/* Enemigos */}
          <div className="enemies flex gap-4 justify-center sm:flex-col sm:w-1/4 sm:items-end">
            {enemies.map(enemy => (
              <div
                key={enemy.id}
                id={`target-${enemy.id}`}
                className={`enemy p-2 rounded w-20 sm:w-full text-center cursor-pointer ${selectedEnemy === enemy.id ? "glow-target" : "bg-gray-800"}`}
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

          {/* Héroes */}
          <div className="heroes flex gap-4 justify-center sm:flex-col sm:w-1/4 sm:items-start">
            {heroes.map(hero => (
              <div
                key={hero.id}
                id={`target-${hero.id}`}
                className="hero relative p-2 bg-gray-800 rounded w-20 sm:w-full cursor-pointer"
                onClick={() => { setSelectedHero(hero.id); setMenuVisible(true); }}
              >
                <div className="hero-name text-center text-xs">{hero.name} (Lv {hero.level})</div>
                <div className="hero-stats text-xs mt-1">
                  <div>HP: {hero.hp}</div>
                  <div>MP: {hero.mp}</div>
                  <div>EXP: {hero.exp}/100</div>
                </div>

                {/* Menu de acciones */}
                {menuVisible && selectedHero === hero.id && (
                  <div ref={menuRef} className="absolute z-50 top-0 left-full ml-1 p-1 bg-gray-700 rounded shadow-md flex flex-col gap-1 text-xs">
                    <button onClick={() => attack(hero.id, "physical")}>Ataque</button>
                    <button onClick={() => setSpellMenuVisible(true)}>Magia</button>
                    <button onClick={() => attack(hero.id, "heal")}>Cura</button>
                  </div>
                )}

                {/* Spell menu */}
                {spellMenuVisible && selectedHero === hero.id && (
                  <div ref={spellRef} className="absolute z-50 top-0 left-full ml-1 p-2 bg-gray-600 rounded shadow-md flex flex-col gap-1 text-xs overflow-y-auto max-h-60">
                    <h4 className="text-center">Magias de Daño</h4>
                    <button onClick={() => attack(hero.id, "magic", true)}>Magia AOE</button>
                    <button onClick={() => attack(hero.id, "magic", false, true)}>DOT (Rojo)</button>

                    <h4 className="text-center mt-2">Magias de Curación/Soporte</h4>
                    <button onClick={() => attack(hero.id, "heal", false, true)}>HoT (Verde)</button>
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
          {heroes.map(hero => (
            <div key={hero.id} className="text-center text-xs">Nivel previo: {hero.level} → Nuevo Nivel: {hero.level + 1}</div>
          ))}
          <button onClick={continueBattle} className="mt-4 bg-green-500 px-4 py-2 rounded text-sm">Continuar</button>
        </div>
      )}

      {floats.map(f => (
        <div
          key={f.id}
          className={`absolute ${f.type === "damage" ? "float-damage" : f.type === "magic" ? "float-magic" : "float-heal"}`}
          style={{ left: f.x, top: f.y }}
        >
          {f.type === "heal" ? `+${f.value}` : f.value}
        </div>
      ))}

      <style jsx>{`
        @keyframes floatUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-70px); opacity: 0; } }
        @keyframes glow { 0% { text-shadow: 0 0 5px #fff, 0 0 10px currentColor; } 100% { text-shadow: 0 0 15px #fff, 0 0 20px currentColor; } }

        .float-damage { 
          color: #880000; 
          text-shadow: 0 0 8px #ff5555, 0 0 12px #cc3333, 0 0 16px #aa1111; 
          font-weight: bold; 
          font-size: 1.2rem;
          animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate;
        }
        .float-magic { 
          color: #330066; 
          text-shadow: 0 0 8px #8855ff, 0 0 12px #7733cc, 0 0 16px #5511aa; 
          font-weight: bold; 
          font-size: 1.2rem;
          animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate;
        }
        .float-heal { 
          color: #006600; 
          text-shadow: 0 0 8px #55ff55, 0 0 12px #33cc33, 0 0 16px #11aa11; 
          font-weight: bold; 
          font-size: 1.2rem;
          animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate;
        }

        .glow-target { box-shadow: 0 0 8px 3px #ff4444; transition: box-shadow 0.3s ease-in-out; }
      `}</style>
    </div>
  );
}
