"use client";
import { useState, useEffect, useRef } from "react";

/**
 * BattleArenaFinalDarkGlow_v2_5
 * - Corrige error de sintaxis (```) que rompía la compilación.
 * - Implementa hook `useIsMobile` para un layout responsive estable sin parpadeos.
 * - Restaura la función `attackInstant` y la conecta al botón "Ataque".
 * - Implementa la lógica de efectos por tiempo (DOT/HOT) en un `useEffect` funcional.
 * - Mantiene todas las mejoras visuales y de UX previas.
 */

type Hero = { id: number; name: string; hp: number; maxHp: number; mp: number; exp: number; level: number };
type Enemy = { id: number; name: string; hp: number; maxHp: number; mp?: number; exp?: number; level?: number };
type FloatNumber = { id: string; value: number; type: "damage" | "magic" | "heal"; x: number; y: number };
type Spell = {
  id: string;
  name: string;
  category: "damage" | "support";
  kind: "instant" | "dot" | "hot" | "aoe";
  power: number;
  duration?: number;
  description?: string;
};
type Effect = {
  id: string;
  targetType: "enemy" | "hero";
  targetId: number;
  kind: "dot" | "hot";
  power: number;
  ticksLeft: number;
  sourceSpellId: string;
};

export default function BattleArenaFinalDarkGlow() {
  const [heroes, setHeroes] = useState<Hero[]>([
    { id: 1, name: "Hero 1", hp: 100, maxHp: 100, mp: 50, exp: 0, level: 1 },
    { id: 2, name: "Hero 2", hp: 120, maxHp: 120, mp: 30, exp: 0, level: 1 },
    { id: 3, name: "Hero 3", hp: 90, maxHp: 90, mp: 40, exp: 0, level: 1 },
  ]);
  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, name: "Enemy 1", hp: 80, maxHp: 80 },
    { id: 2, name: "Enemy 2", hp: 60, maxHp: 60 },
    { id: 3, name: "Enemy 3", hp: 70, maxHp: 70 },
  ]);

  const [selectedEnemy, setSelectedEnemy] = useState<number | null>(null);
  const [activeHeroId, setActiveHeroId] = useState<number | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [spellModalOpen, setSpellModalOpen] = useState(false);
  const [floats, setFloats] = useState<FloatNumber[]>([]);
  const [expGain, setExpGain] = useState(0);
  const [victory, setVictory] = useState(false);
  const [effects, setEffects] = useState<Effect[]>([]);
  const [awaitingTarget, setAwaitingTarget] = useState<{ spell: Spell; casterId: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [spellTab, setSpellTab] = useState<"damage" | "support">("damage");

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const makeId = (prefix = "") => `${prefix}${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

  const spawnFloatOnTarget = (targetId: string, value: number, type: FloatNumber["type"]) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;
    const rect = targetElement.getBoundingClientRect();
    const floatId = makeId("float_");
    setFloats(prev => [...prev, {
      id: floatId,
      value,
      type,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }]);
    setTimeout(() => setFloats(prev => prev.filter(f => f.id !== floatId)), 1500);
  };

  useEffect(() => {
    const tickInterval = setInterval(() => {
      setEffects(prevEffects => {
        const nextEffects: Effect[] = [];
        if (prevEffects.length === 0) return prevEffects;

        prevEffects.forEach(effect => {
          if (effect.ticksLeft > 0) {
            if (effect.kind === 'dot') {
              setEnemies(prev => prev.map(e => e.id === effect.targetId ? { ...e, hp: Math.max(0, e.hp - effect.power) } : e));
              spawnFloatOnTarget(`enemy-${effect.targetId}`, effect.power, 'damage');
            } else if (effect.kind === 'hot') {
              setHeroes(prev => prev.map(h => h.id === effect.targetId ? { ...h, hp: Math.min(h.maxHp, h.hp + effect.power) } : h));
              spawnFloatOnTarget(`hero-${effect.targetId}`, effect.power, 'heal');
            }
            if (effect.ticksLeft - 1 > 0) {
              nextEffects.push({ ...effect, ticksLeft: effect.ticksLeft - 1 });
            }
          }
        });
        return nextEffects;
      });
    }, 1000);
    return () => clearInterval(tickInterval);
  }, []);

  const spells: Spell[] = [
    { id: "s_fireball", name: "Fireball", category: "damage", kind: "instant", power: 28, description: "Impacto directo: daño instantáneo." },
    { id: "s_burning", name: "Burning (DOT)", category: "damage", kind: "dot", power: 6, duration: 5, description: "Quemadura: aplica daño cada 1s durante 5s." },
    { id: "s_lightning", name: "Lightning", category: "damage", kind: "instant", power: 34, description: "Daño mágico potente." },
    { id: "s_heal", name: "Heal", category: "support", kind: "instant", power: 30, description: "Cura instantánea a un aliado." },
    { id: "s_regen", name: "Regeneration (HOT)", category: "support", kind: "hot", power: 6, duration: 5, description: "Regeneración: cura cada 1s durante 5s." },
    { id: "s_bless", name: "Bless", category: "support", kind: "instant", power: 10, description: "Buff temporal (visual)." },
  ];

  const handleAction = (casterId: number, spell: Spell) => {
    if (victory) return;
    setAwaitingTarget({ spell, casterId });
    setMenuVisible(false);
    setSpellModalOpen(false);
    if (spell.category === "damage" && !selectedEnemy) {
        const firstAliveEnemy = enemies.find(e => e.hp > 0);
        if (firstAliveEnemy) setSelectedEnemy(firstAliveEnemy.id);
    }
  };

  const executeActionOnTarget = (targetId: number, targetType: 'hero' | 'enemy') => {
    if (!awaitingTarget) return;
    const { spell, casterId } = awaitingTarget;

    if (spell.category === 'damage' && targetType === 'enemy') {
        if (spell.kind === 'instant') {
            setEnemies(prev => prev.map(e => e.id === targetId ? { ...e, hp: Math.max(0, e.hp - spell.power) } : e));
            spawnFloatOnTarget(`enemy-${targetId}`, spell.power, 'magic');
            setExpGain(prev => prev + spell.power);
        } else if (spell.kind === 'dot') {
            setEffects(prev => [...prev, { id: makeId(), targetId, targetType, kind: 'dot', power: spell.power, ticksLeft: spell.duration || 5, sourceSpellId: spell.id }]);
            spawnFloatOnTarget(`enemy-${targetId}`, 0, 'magic');
        }
    } else if (spell.category === 'support' && targetType === 'hero') {
        if (spell.kind === 'instant') {
            setHeroes(prev => prev.map(h => h.id === targetId ? { ...h, hp: Math.min(h.maxHp, h.hp + spell.power) } : h));
            spawnFloatOnTarget(`hero-${targetId}`, spell.power, 'heal');
        } else if (spell.kind === 'hot') {
            setEffects(prev => [...prev, { id: makeId(), targetId, targetType, kind: 'hot', power: spell.power, ticksLeft: spell.duration || 5, sourceSpellId: spell.id }]);
            spawnFloatOnTarget(`hero-${targetId}`, 0, 'heal');
        }
    }

    setAwaitingTarget(null);
    setSelectedEnemy(null);
  };
  
  const attackInstant = (casterId: number) => {
    if (!selectedEnemy) return;
    const dmg = Math.floor(Math.random() * 18) + 6;
    setEnemies((prev) => prev.map((e) => (e.id === selectedEnemy ? { ...e, hp: Math.max(0, e.hp - dmg) } : e)));
    spawnFloatOnTarget(`enemy-${selectedEnemy}`, dmg, "damage");
    setMenuVisible(false);
    setActiveHeroId(null);
    setSelectedEnemy(null);
  };

  useEffect(() => {
    if (enemies.length > 0 && enemies.every(e => e.hp <= 0)) {
      setVictory(true);
    }
  }, [enemies]);

  const continueBattle = () => {
    setVictory(false);
    setEnemies([
      { id: 1, name: "Enemy 1", hp: 80, maxHp: 80 },
      { id: 2, name: "Enemy 2", hp: 60, maxHp: 60 },
      { id: 3, name: "Enemy 3", hp: 70, maxHp: 70 },
    ]);
    setHeroes(prev => prev.map(h => ({ ...h, hp: h.maxHp })));
    setExpGain(0);
    setEffects([]);
    setFloats([]);
  };

  return (
    <div className="battle-arena p-2 bg-gray-900 text-white min-h-screen flex flex-col items-center">
      <h2 className="text-xl mb-3 text-center">BattleArena – Dark Glow (v2.5 Corregida)</h2>

      {!victory && (
        <div className={`battle-field relative flex w-full h-[calc(100vh-100px)] ${isMobile ? "flex-col justify-between" : "flex-row justify-between"}`}>
          <div className="enemies flex gap-4 justify-center">
            {enemies.map((enemy) => {
               const hasDot = effects.some(ef => ef.targetType === "enemy" && ef.targetId === enemy.id && ef.kind === "dot");
              return (
                <div
                  key={enemy.id}
                  id={`enemy-${enemy.id}`}
                  className={`enemy p-2 rounded w-20 sm:w-full text-center cursor-pointer bg-gray-800 ${selectedEnemy === enemy.id ? "selected" : ""}`}
                  onClick={() => awaitingTarget && awaitingTarget.spell.category === 'damage' ? executeActionOnTarget(enemy.id, 'enemy') : setSelectedEnemy(enemy.id)}
                >
                  {hasDot && <div className="aura-dot" />}
                  <div className="enemy-name text-xs">{enemy.name}</div>
                  <div className="enemy-stats text-xs mt-1">
                    <div>HP: {enemy.hp}</div>
                    <div>MP: {enemy.mp ?? 0}</div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="battle-center flex-1"></div>

          <div className="heroes flex gap-4 justify-center">
            {heroes.map((hero) => {
              const hasHot = effects.some(ef => ef.targetType === "hero" && ef.targetId === hero.id && ef.kind === "hot");
              return (
                <div
                  key={hero.id}
                  id={`hero-${hero.id}`}
                  className="hero relative p-2 bg-gray-800 rounded w-20 sm:w-full cursor-pointer"
                  onClick={() => awaitingTarget && awaitingTarget.spell.category === 'support' ? executeActionOnTarget(hero.id, 'hero') : (() => { setActiveHeroId(hero.id); setMenuVisible(true); })()}
                >
                  {hasHot && <div className="aura-hot" />}
                  <div className="hero-name text-center text-xs">{hero.name} (Lv {hero.level})</div>
                  <div className="hero-stats text-xs mt-1">
                    <div>HP: {hero.hp} / {hero.maxHp}</div>
                    <div>MP: {hero.mp}</div>
                  </div>
                  {menuVisible && activeHeroId === hero.id && (
                    <div ref={menuRef} className="absolute z-50 top-0 left-full ml-1 p-1 bg-gray-700 rounded shadow-md flex flex-col gap-1 text-xs">
                      <button onClick={() => attackInstant(hero.id)}>Ataque</button>
                      <button onClick={() => setSpellModalOpen(true)}>Magia</button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {victory && (
        <div className="victory-screen absolute top-0 left-0 w-full h-full bg-black bg-opacity-80 flex flex-col items-center justify-center text-white p-4">
          <h2 className="text-3xl mb-4 text-center">¡Victoria!</h2>
          <div className="mb-2 text-center">EXP ganada: {expGain}</div>
          <button onClick={continueBattle} className="mt-4 bg-green-500 px-4 py-2 rounded text-sm">Continuar</button>
        </div>
      )}
      
      {floats.map(f => (
        <div key={f.id} className={`absolute ${f.type === "damage" ? "float-damage" : f.type === "magic" ? "float-magic" : "float-heal"}`} style={{ left: f.x, top: f.y }}>
          {f.type === "heal" ? `+${f.value}` : f.value}
        </div>
      ))}
      
      {spellModalOpen && (
        <div className="spell-modal fixed inset-0 z-50 flex items-center justify-center" onClick={() => setSpellModalOpen(false)}>
          <div className="modal-backdrop" />
          <div className="modal-window" role="dialog" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="tabs">
                <button className={`tab ${spellTab === "damage" ? "active" : ""}`} onClick={() => setSpellTab("damage")}>🔥 Daño</button>
                <button className={`tab ${spellTab === "support" ? "active" : ""}`} onClick={() => setSpellTab("support")}>🌿 Soporte</button>
                <button className="tab cancel" onClick={() => setSpellModalOpen(false)}>✕</button>
              </div>
            </div>
            <div className="modal-list">
              {spells.filter(s => s.category === spellTab).map(sp => (
                <div key={sp.id} className="spell-row" onClick={() => handleAction(activeHeroId!, sp)}>
                    <div className="spell-icon">{sp.kind === "dot" ? "🔥" : sp.kind === "hot" ? "🌿" : "✦"}</div>
                    <div className="spell-info">
                      <div className="spell-name">{sp.name}</div>
                      <div className="spell-power text-xs">{sp.kind === "dot" || sp.kind === "hot" ? `${sp.power}/tick × ${sp.duration ?? 5}` : `${sp.power} dmg/heal`}</div>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes floatUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-70px); opacity: 0; } }
        @keyframes glow { 0% { text-shadow: 0 0 6px #fff, 0 0 10px currentColor; } 100% { text-shadow: 0 0 14px #fff, 0 0 20px currentColor; } }
        .float-damage { color: #880000; text-shadow: 0 0 8px #ff5555, 0 0 12px #cc3333, 0 0 16px #aa1111; font-weight: bold; font-size: 1.2rem; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; pointer-events: none; }
        .float-magic { color: #330066; text-shadow: 0 0 8px #8855ff, 0 0 12px #7733cc, 0 0 16px #5511aa; font-weight: bold; font-size: 1.2rem; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; pointer-events: none; }
        .float-heal { color: #006600; text-shadow: 0 0 8px #55ff55, 0 0 12px #33cc33, 0 0 16px #11aa11; font-weight: bold; font-size: 1.05rem; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; pointer-events: none; }
        .enemy.selected { box-shadow: 0 0 8px 3px #ff4444; transition: box-shadow 0.3s ease-in-out; }
        .aura-dot { position: absolute; inset: -4px; border-radius: 6px; box-shadow: 0 0 10px 4px rgba(255,80,80,0.2), 0 0 18px 6px rgba(255,80,80,0.1); pointer-events: none; animation: pulse-dot 1.2s infinite; }
        .aura-hot { position: absolute; inset: -4px; border-radius: 6px; box-shadow: 0 0 10px 4px rgba(80,255,120,0.2), 0 0 18px 6px rgba(80,255,120,0.1); pointer-events: none; animation: pulse-hot 1.2s infinite; }
        @keyframes pulse-dot { 0% { transform: scale(1); opacity: .8; } 50% { transform: scale(1.05); opacity: 1; } 100% { transform: scale(1); opacity: .8; } }
        @keyframes pulse-hot { 0% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.06); opacity: 1; } 100% { transform: scale(1); opacity: .9; } }
        .spell-modal { }
        .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(3px); }
        .modal-window {
          position: relative;
          width: min(480px, 90vw);
          max-height: 70vh;
          background: #111;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.6);
          display: flex;
          flex-direction: column;
        }
        .modal-header { padding: 8px; border-bottom: 1px solid #333; display:flex; align-items:center; gap:8px; }
        .tabs { display:flex; gap:8px; align-items:center; }
        .tab { background: #222; color: #ddd; padding:6px 10px; border-radius:6px; border:none; cursor:pointer; }
        .tab.active { background: #444; }
        .tab.cancel { margin-left: auto; background: #333; }

        .modal-list { padding: 10px; overflow-y: auto; display:flex; flex-direction:column; gap:8px; }
        .spell-row { display:flex; align-items:center; justify-content:space-between; position:relative; padding:8px; border-radius:8px; transition: background .12s; cursor:pointer; }
        .spell-row:hover { background: #333; }
        .spell-icon { width:36px; height:36px; display:flex; align-items:center; justify-content:center; border-radius:6px; background: #222; margin-right: 8px; }
        .spell-info { display:flex; flex-direction:column; }
        .spell-name { font-weight:600; }
        .spell-power { color: #bbb; }
      `}</style>
    </div>
  );
}
