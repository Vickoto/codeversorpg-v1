"use client";
import { useEffect, useRef, useState } from "react";

/**
 * BattleArenaFinalDarkGlow_v2_4
 * - Spell selector modal with tabs (Damage / Support)
 * - DOT (Burning) and HOT (Regeneration) system: 5 ticks, 1s per tick
 * - Aura visual (red for DOT, green for HOT) while effect active
 * - Floats per tick and instant floats on cast
 * - Responsive modal (scrollable) for mobile & desktop
 *
 * Drop into a Next.js page or component route. Isolated: no external dependencies.
 */

type Hero = {
  id: number;
  name: string;
  hp: number;
  maxHp: number;
  mp: number;
  exp: number;
  level: number;
  buffs?: { id: string; type: string; value: number; ticksLeft: number }[];
};

type Enemy = { id: number; name: string; hp: number; mp?: number; exp?: number };

type FloatNumber = { id: string; value: number; type: "damage" | "magic" | "heal"; x: number; y: number };

type Spell = {
  id: string;
  name: string;
  category: "damage" | "support";
  kind: "instant" | "dot" | "hot" | "aoe";
  power: number; // instant damage / heal or tick power for dot/hot
  duration?: number; // ticks for dot/hot
  description?: string;
};

type Effect = {
  id: string;
  targetType: "enemy" | "hero";
  targetId: number;
  kind: "dot" | "hot";
  power: number; // per tick
  ticksLeft: number;
  sourceSpellId: string;
};

export default function BattleArenaFinalDarkGlow_v2_4() {
  // --- initial data (placeholders) ---
  const [heroes, setHeroes] = useState<Hero[]>([
    { id: 1, name: "Hero 1", hp: 100, maxHp: 100, mp: 50, exp: 0, level: 1, buffs: [] },
    { id: 2, name: "Hero 2", hp: 120, maxHp: 120, mp: 30, exp: 0, level: 1, buffs: [] },
    { id: 3, name: "Hero 3", hp: 90, maxHp: 90, mp: 40, exp: 0, level: 1, buffs: [] },
  ]);

  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, name: "Slime", hp: 80, mp: 0 },
    { id: 2, name: "Goblin", hp: 60, mp: 0 },
    { id: 3, name: "Bat", hp: 70, mp: 0 },
  ]);

  // floats, effects, UI states
  const [floats, setFloats] = useState<FloatNumber[]>([]);
  const [effects, setEffects] = useState<Effect[]>([]); // active DOT/HOT effects
  const [selectedEnemy, setSelectedEnemy] = useState<number | null>(null);
  const [activeHeroId, setActiveHeroId] = useState<number | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);

  // Spell selector modal
  const [spellModalOpen, setSpellModalOpen] = useState(false);
  const [spellTab, setSpellTab] = useState<"damage" | "support">("damage");
  const [hoverSpellId, setHoverSpellId] = useState<string | null>(null);
  const [selectedSpell, setSelectedSpell] = useState<Spell | null>(null);
  const [awaitingTarget, setAwaitingTarget] = useState<
    { spell: Spell; casterId: number } | null
  >(null);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const floatCleanupRef = useRef<NodeJS.Timeout | null>(null);

  // Spell definitions (hardcoded for testing)
  const spells: Spell[] = [
    { id: "s_fireball", name: "Fireball", category: "damage", kind: "instant", power: 28, description: "Impacto directo: daño instantáneo." },
    { id: "s_burning", name: "Burning (DOT)", category: "damage", kind: "dot", power: 6, duration: 5, description: "Quemadura: aplica daño cada 1s durante 5s." },
    { id: "s_lightning", name: "Lightning", category: "damage", kind: "instant", power: 34, description: "Daño mágico potente." },
    { id: "s_heal", name: "Heal", category: "support", kind: "instant", power: 30, description: "Cura instantánea a un aliado." },
    { id: "s_regen", name: "Regeneration (HOT)", category: "support", kind: "hot", power: 6, duration: 5, description: "Regeneración: cura cada 1s durante 5s." },
    { id: "s_bless", name: "Bless", category: "support", kind: "instant", power: 10, description: "Buff temporal (visual)." },
  ];

  const makeId = (prefix = "") => `${prefix}${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  // --- utility: spawn floats ---
  const spawnFloatAt = (x: number, y: number, value: number, type: FloatNumber["type"]) => {
    const id = makeId("f_");
    setFloats((p) => [...p, { id, value, type, x, y }]);
    // cleanup after 1.5s
    setTimeout(() => setFloats((p) => p.filter((f) => f.id !== id)), 1500);
  };

  const spawnFloatOnEnemy = (enemyId: number, value: number, type: FloatNumber["type"]) => {
    const el = document.getElementById(`enemy-${enemyId}`);
    const rect = el?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : 100;
    const y = rect ? rect.top + rect.height / 2 : 100;
    spawnFloatAt(x, y, value, type);
  };

  const spawnFloatOnHero = (heroId: number, value: number, type: FloatNumber["type"]) => {
    const el = document.getElementById(`hero-${heroId}`);
    const rect = el?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : 100;
    const y = rect ? rect.top + rect.height / 2 : 100;
    spawnFloatAt(x, y, value, type);
  };

  // --- tick loop for effects (DOT/HOT) every 1s ---
  useEffect(() => {
    const tick = setInterval(() => {
      setEffects((prev) => {
        if (prev.length === 0) return prev;
        const next: Effect[] = [];
        prev.forEach((ef) => {
          if (ef.ticksLeft <= 0) return;
          // apply tick
          if (ef.kind === "dot") {
            // apply damage to enemy
            setEnemies((enPrev) => {
              const updated = enPrev.map((e) => {
                if (e.id === ef.targetId) {
                  const newHp = Math.max(0, e.hp - ef.power);
                  return { ...e, hp: newHp };
                }
                return e;
              });
              return updated;
            });
            spawnFloatOnEnemy(ef.targetId, ef.power, "damage");
          } else if (ef.kind === "hot") {
            // apply heal to hero
            setHeroes((hPrev) => {
              const updated = hPrev.map((h) => {
                if (h.id === ef.targetId) {
                  const newHp = Math.min(h.maxHp, h.hp + ef.power);
                  return { ...h, hp: newHp };
                }
                return h;
              });
              return updated;
            });
            spawnFloatOnHero(ef.targetId, ef.power, "heal");
          }
          // decrease ticks
          const remaining = ef.ticksLeft - 1;
          if (remaining > 0) next.push({ ...ef, ticksLeft: remaining });
        });
        return next;
      });

      // check victory after ticking DOTs
      setTimeout(() => {
        setEffects((e) => e.filter(Boolean)); // keep stable
        setTimeout(() => {
          // small timeout to let state settle then check
          if (enemies.every((e) => e.hp <= 0)) {
            setEffects([]);
            setTimeout(() => setEnemies((prev) => prev), 10); // no-op to re-render maybe
            setTimeout(() => setVictory(true), 50);
          }
        }, 30);
      }, 20);
    }, 1000);

    return () => clearInterval(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [/* none, tick uses state setters */]);

  // --- apply spell logic after selecting target ---
  const applySpellToEnemy = (spell: Spell, casterId: number, enemyId: number) => {
    if (spell.kind === "instant") {
      const dmg = spell.power;
      setEnemies((prev) => prev.map((e) => (e.id === enemyId ? { ...e, hp: Math.max(0, e.hp - dmg) } : e)));
      spawnFloatOnEnemy(enemyId, spell.power, spell.category === "damage" ? "damage" : "magic");
    } else if (spell.kind === "dot") {
      // add effect
      const ticks = spell.duration ?? 5;
      const ef: Effect = {
        id: makeId("ef_"),
        targetType: "enemy",
        targetId: enemyId,
        kind: "dot",
        power: spell.power,
        ticksLeft: ticks,
        sourceSpellId: spell.id,
      };
      setEffects((p) => [...p, ef]);
      // spawn small immediate visual and float
      spawnFloatOnEnemy(enemyId, 0, "magic"); // 0-value just shows particle maybe
    } else if (spell.kind === "aoe") {
      // apply to all enemies
      setEnemies((prev) => prev.map((e) => ({ ...e, hp: Math.max(0, e.hp - spell.power) })));
      enemies.forEach((en) => spawnFloatOnEnemy(en.id, spell.power, "magic"));
    }
  };

  const applySpellToHero = (spell: Spell, casterId: number, heroId: number) => {
    if (spell.kind === "instant") {
      const heal = spell.power;
      setHeroes((prev) => prev.map((h) => (h.id === heroId ? { ...h, hp: Math.min(h.maxHp, h.hp + heal) } : h)));
      spawnFloatOnHero(heroId, spell.power, "heal");
    } else if (spell.kind === "hot") {
      const ticks = spell.duration ?? 5;
      const ef: Effect = {
        id: makeId("ef_"),
        targetType: "hero",
        targetId: heroId,
        kind: "hot",
        power: spell.power,
        ticksLeft: ticks,
        sourceSpellId: spell.id,
      };
      setEffects((p) => [...p, ef]);
      spawnFloatOnHero(heroId, 0, "heal");
    }
  };

  // --- selection flow when we have awaitingTarget ---
  useEffect(() => {
    if (!awaitingTarget) return;
    // open a hint? we already show target mode by awaitingTarget state
  }, [awaitingTarget]);

  // helper: when clicking enemy
  const onEnemyClick = (enemyId: number) => {
    if (awaitingTarget) {
      const { spell, casterId } = awaitingTarget;
      applySpellToEnemy(spell, casterId, enemyId);
      setAwaitingTarget(null);
      setSpellModalOpen(false);
      setSelectedSpell(null);
      setMenuVisible(false);
      setActiveHeroId(null);
      return;
    }
    setSelectedEnemy(enemyId);
  };

  // helper: when clicking hero
  const onHeroClick = (heroId: number) => {
    if (awaitingTarget) {
      const { spell, casterId } = awaitingTarget;
      applySpellToHero(spell, casterId, heroId);
      setAwaitingTarget(null);
      setSpellModalOpen(false);
      setSelectedSpell(null);
      setMenuVisible(false);
      setActiveHeroId(null);
      return;
    }
    setActiveHeroId(heroId);
    setMenuVisible(true);
  };

  // cancel awaiting target by clicking outside handled in document listener (below)
  useEffect(() => {
    const handleDoc = (e: MouseEvent) => {
      // if awaitingTarget and click outside heroes/enemies, cancel
      if (!awaitingTarget) return;
      const t = e.target as HTMLElement;
      if (!t.closest(".hero") && !t.closest(".enemy") && !t.closest(".spell-modal")) {
        setAwaitingTarget(null);
      }
    };
    document.addEventListener("mousedown", handleDoc);
    return () => document.removeEventListener("mousedown", handleDoc);
  }, [awaitingTarget]);

  // document click for menu close
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuVisible && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuVisible(false);
        setActiveHeroId(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuVisible]);

  // Victory check
  useEffect(() => {
    if (enemies.length > 0 && enemies.every((e) => e.hp <= 0)) {
      setVictory(true);
    }
  }, [enemies]);

  // Reset / continue
  const continueBattle = () => {
    setVictory(false);
    setEnemies([
      { id: 1, name: "Slime", hp: 80, mp: 0 },
      { id: 2, name: "Goblin", hp: 60, mp: 0 },
      { id: 3, name: "Bat", hp: 70, mp: 0 },
    ]);
    setHeroes((h) => h.map((hh) => ({ ...hh, hp: hh.maxHp, buffs: [] })));
    setEffects([]);
    setFloats([]);
    setAwaitingTarget(null);
    setSpellModalOpen(false);
    setSelectedSpell(null);
    setSelectedEnemy(null);
  };

  // small UI helper: open spell modal for a caster
  const openSpellModal = (casterId: number) => {
    setActiveHeroId(casterId);
    setMenuVisible(false);
    setSpellModalOpen(true);
    setSpellTab("damage");
  };

  // --- rendering ---
  return (
    <div className="battle-arena p-2 bg-gray-900 text-white min-h-screen flex flex-col items-center">
      <h2 className="text-xl mb-3 text-center">BattleArena – DOT/HOT & Spell Selector</h2>

      {!victory && (
        <div className={`battle-field relative flex w-full h-[calc(100vh-140px)] ${window?.innerWidth < 640 ? "flex-col justify-between" : "flex-row justify-between"}`}>
          {/* Enemies (top on mobile, right on desktop) */}
          <div className={`enemies ${window?.innerWidth < 640 ? "flex justify-center gap-4" : "flex flex-col gap-4 w-1/4 justify-start items-end"}`}>
            {enemies.map((enemy) => {
              // determine if enemy has active dot effect
              const hasDot = effects.some((ef) => ef.targetType === "enemy" && ef.targetId === enemy.id && ef.kind === "dot");
              return (
                <div
                  key={enemy.id}
                  id={`enemy-${enemy.id}`}
                  className={`enemy p-2 rounded w-20 sm:w-full text-center cursor-pointer ${selectedEnemy === enemy.id ? "selected" : ""}`}
                  onClick={() => onEnemyClick(enemy.id)}
                  style={{ position: "relative" }}
                >
                  {/* aura for DOT */}
                  {hasDot && <div className="aura-dot" aria-hidden />}
                  <div className="enemy-name text-xs">{enemy.name}</div>
                  <div className="enemy-stats text-xs mt-1">
                    <div>HP: {enemy.hp}</div>
                    <div>MP: {enemy.mp ?? 0}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* center battlefield */}
          <div className="battle-center flex-1" />

          {/* Heroes (bottom on mobile, left on desktop) */}
          <div className={`heroes ${window?.innerWidth < 640 ? "flex justify-center gap-4" : "flex flex-col gap-4 w-1/4 justify-start items-start"}`}>
            {heroes.map((hero) => {
              const hasHot = effects.some((ef) => ef.targetType === "hero" && ef.targetId === hero.id && ef.kind === "hot");
              return (
                <div
                  key={hero.id}
                  id={`hero-${hero.id}`}
                  className={`hero relative p-2 bg-gray-800 rounded w-20 sm:w-full cursor-pointer ${awaitingTarget ? "dim-target" : ""}`}
                  onClick={() => onHeroClick(hero.id)}
                >
                  {hasHot && <div className="aura-hot" aria-hidden />}
                  <div className="hero-name text-center text-xs">{hero.name} (Lv {hero.level})</div>
                  <div className="hero-stats text-xs mt-1">
                    <div>HP: {hero.hp} / {hero.maxHp}</div>
                    <div>MP: {hero.mp}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Victory */}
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

      {/* Floats */}
      {floats.map((f) => (
        <div key={f.id} className={`absolute ${f.type === "damage" ? "float-damage" : f.type === "magic" ? "float-magic" : "float-heal"}`} style={{ left: f.x, top: f.y }}>
          {f.type === "heal" ? `+${f.value}` : f.value}
        </div>
      ))}

      {/* Spell modal overlay (scrollable) */}
      {spellModalOpen && (
        <div className="spell-modal fixed inset-0 z-50 flex items-center justify-center">
          <div className="modal-backdrop" onClick={() => { setSpellModalOpen(false); setAwaitingTarget(null); }} />
          <div className="modal-window" role="dialog" aria-modal="true">
            <div className="modal-header">
              <div className="tabs">
                <button className={`tab ${spellTab === "damage" ? "active" : ""}`} onClick={() => setSpellTab("damage")}>🔥 Daño</button>
                <button className={`tab ${spellTab === "support" ? "active" : ""}`} onClick={() => setSpellTab("support")}>🌿 Soporte</button>
                <button className="tab cancel" onClick={() => setSpellModalOpen(false)}>✕</button>
              </div>
            </div>

            <div className="modal-list">
              {(spellTab === "damage" ? spells.filter(s => s.category === "damage") : spells.filter(s => s.category === "support")).map((sp) => (
                <div key={sp.id} className="spell-row">
                  <div className="spell-main" onClick={() => {
                    // select spell and enter target mode
                    setSelectedSpell(sp);
                    // if instant AoE apply immediately
                    if (sp.kind === "aoe") {
                      // AoE on enemies or heroes depends on category
                      if (sp.category === "damage") {
                        enemies.forEach((en) => applySpellToEnemy(sp, activeHeroId ?? 1, en.id));
                      } else {
                        heroes.forEach((h) => applySpellToHero(sp, activeHeroId ?? 1, h.id));
                      }
                      setSpellModalOpen(false);
                      setSelectedSpell(null);
                      setAwaitingTarget(null);
                      return;
                    }
                    // otherwise set awaiting target
                    setAwaitingTarget({ casterId: activeHeroId ?? 1, spell: sp });
                  }}>
                    <div className="spell-icon">{sp.kind === "dot" ? "🔥" : sp.kind === "hot" ? "🌿" : sp.kind === "instant" ? "✦" : "●"}</div>
                    <div className="spell-info">
                      <div className="spell-name">{sp.name}</div>
                      <div className="spell-power text-xs">{sp.kind === "dot" || sp.kind === "hot" ? `${sp.power}/tick × ${sp.duration ?? 5}` : `${sp.power} dmg/heal`}</div>
                    </div>
                  </div>
                  <button className="spell-help" onClick={(e) => { e.stopPropagation(); setHoverSpellId(sp.id); }}>
                    ❓
                  </button>

                  {/* small tooltip/modal for description */}
                  {hoverSpellId === sp.id && (
                    <div className="spell-desc" onMouseLeave={() => setHoverSpellId(null)}>
                      <div className="desc-title">{sp.name}</div>
                      <div className="desc-text">{sp.description}</div>
                      <div className="desc-extra text-xs">Power: {sp.power}{sp.duration ? ` · Duration: ${sp.duration}s` : ""}</div>
                      <button className="desc-close" onClick={() => setHoverSpellId(null)}>Cerrar</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* action menu for hero (small) */}
      {menuVisible && activeHeroId && (
        <div className="action-menu fixed bottom-6 left-6 z-40" ref={menuRef}>
          <div className="action-card p-2 rounded bg-gray-800">
            <button className="action-btn" onClick={() => { attackInstant(activeHeroId, "physical"); setMenuVisible(false); }}>Ataque</button>
            <button className="action-btn" onClick={() => openSpellModal(activeHeroId)}>Magia</button>
            <button className="action-btn" onClick={() => { setMenuVisible(false); setActiveHeroId(null); }}>Cerrar</button>
          </div>
        </div>
      )}

      <style jsx>{`
        /* ---------- FLOATS / GLOW ---------- */
        @keyframes floatUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-70px); opacity: 0; } }
        @keyframes glow { 0% { text-shadow: 0 0 6px #fff, 0 0 10px currentColor; } 100% { text-shadow: 0 0 14px #fff, 0 0 20px currentColor; } }

        .float-damage {
          color: #6b0000;
          text-shadow: 0 0 6px #ff6666, 0 0 10px #cc4444, 0 0 14px #880000;
          font-weight: 700;
          font-size: 1.15rem;
          animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate;
          pointer-events: none;
        }
        .float-magic {
          color: #2e0b4e;
          text-shadow: 0 0 6px #bfaaff, 0 0 10px #9f77ff, 0 0 14px #551177;
          font-weight: 700;
          font-size: 1.15rem;
          animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate;
          pointer-events: none;
        }
        .float-heal {
          color: #0b5b0b;
          text-shadow: 0 0 6px #aaffaa, 0 0 10px #77ff77, 0 0 14px #119911;
          font-weight: 700;
          font-size: 1.05rem;
          animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate;
          pointer-events: none;
        }

        /* aura effects */
        .aura-dot {
          position: absolute;
          inset: -6px;
          border-radius: 8px;
          box-shadow: 0 0 12px 6px rgba(255,80,80,0.16), 0 0 22px 8px rgba(255,80,80,0.08);
          pointer-events: none;
          animation: pulse-dot 1s infinite;
        }
        .aura-hot {
          position: absolute;
          inset: -6px;
          border-radius: 8px;
          box-shadow: 0 0 10px 5px rgba(80,255,120,0.14), 0 0 18px 6px rgba(80,255,120,0.06);
          pointer-events: none;
          animation: pulse-hot 1s infinite;
        }
        @keyframes pulse-dot { 0% { transform: scale(1); opacity: .85 } 50% { transform: scale(1.03); opacity: .95 } 100% { transform: scale(1); opacity: .85 } }
        @keyframes pulse-hot { 0% { transform: scale(1); opacity: .9 } 50% { transform: scale(1.04); opacity: 1 } 100% { transform: scale(1); opacity: .9 } }

        /* selected enemy glow (only outline) */
        .enemy.selected { box-shadow: 0 0 10px 4px rgba(255, 120, 120, 0.9); transition: box-shadow .18s ease-in-out; }

        /* dim target mode */
        .dim-target { opacity: 0.95; }

        /* modal (spell selector) */
        .spell-modal { }
        .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(3px); }
        .modal-window {
          position: relative;
          width: min(880px, 94%);
          max-height: 86vh;
          background: linear-gradient(180deg, rgba(20,20,22,0.98), rgba(14,14,16,0.98));
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.6);
          display: flex;
          flex-direction: column;
        }
        .modal-header { padding: 8px; border-bottom: 1px solid rgba(255,255,255,0.03); display:flex; align-items:center; gap:8px; }
        .tabs { display:flex; gap:8px; align-items:center; }
        .tab { background: transparent; color: #ddd; padding:6px 10px; border-radius:6px; border:1px solid rgba(255,255,255,0.03); cursor:pointer; }
        .tab.active { background: rgba(255,255,255,0.03); border-color: rgba(255,255,255,0.08); }
        .tab.cancel { margin-left: auto; background: rgba(255,255,255,0.02); }

        .modal-list { padding: 10px; overflow-y: auto; display:flex; flex-direction:column; gap:8px; }
        .spell-row { display:flex; align-items:center; justify-content:space-between; position:relative; }
        .spell-main { display:flex; gap:8px; align-items:center; cursor:pointer; flex:1; padding:8px; border-radius:8px; transition: background .12s; }
        .spell-main:hover { background: rgba(255,255,255,0.02); }
        .spell-icon { width:36px; height:36px; display:flex; align-items:center; justify-content:center; border-radius:6px; background: rgba(255,255,255,0.02); }
        .spell-info { display:flex; flex-direction:column; }
        .spell-name { font-weight:600; }
        .spell-power { color: #bbb; }

        .spell-help { background: transparent; border: none; color: #fff; cursor:pointer; padding:6px 8px; margin-left:8px; }
        .spell-desc {
          position:absolute; right:0; top:0; width:260px; background:#0f0f11; border-radius:8px; padding:8px; box-shadow:0 6px 18px rgba(0,0,0,0.6); z-index:60;
        }
        .desc-title { font-weight:700; margin-bottom:6px; }
        .desc-text { font-size: 13px; color:#ccc; margin-bottom:6px; }
        .desc-extra { text-align: left; } /* alineación para descripciones */
        .desc-close { background:#222; border:none; color:#fff; padding:6px 8px; border-radius:6px; cursor:pointer; }

        /* action menu */
        .action-menu .action-card { min-width:140px; }
        .action-btn { display:block; width:100%; text-align:left; padding:8px; background:transparent; border:none; color:#eee; margin-bottom:6px; border-radius:6px; cursor:pointer; }
        .action-btn:hover { background: rgba(255,255,255,0.03); }

        /* small responsive tweaks */
        @media (max-width: 640px) {
          .modal-window { width: 94%; height: 72vh; border-radius: 8px; }
          .spell-row { padding-right: 40px; }
        }
      `}</style>
    </div>
  );

  // ---- helper functions placed after return to keep above code clean ----

  function attackInstant(casterId: number, type: "physical" | "magic") {
    // quick physical attack to selected enemy
    if (!selectedEnemy) return;
    const dmg = type === "physical" ? Math.floor(Math.random() * 18) + 6 : Math.floor(Math.random() * 22) + 10;
    setEnemies((prev) => prev.map((e) => (e.id === selectedEnemy ? { ...e, hp: Math.max(0, e.hp - dmg) } : e)));
    spawnFloatOnEnemy(selectedEnemy, dmg, type === "physical" ? "damage" : "magic");
    setSelectedEnemy(null);
  }
}