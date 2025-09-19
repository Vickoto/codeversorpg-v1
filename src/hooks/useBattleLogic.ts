/**
 * @fileOverview Este hook encapsula toda la lógica de gestión de una batalla de entrenamiento.
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import type { Personaje, Enemy, BattleLogEntry, BattleResult, EquipmentItem, InventoryItem } from '@/lib/types';
import { SYNTAX_SLIME_KING } from '@/lib/data/monsters';
import { recalculateStats } from '@/lib/stats';

// Estado inicial para una batalla
const getInitialBattleState = () => {
    const lootPinata: Enemy = { ...SYNTAX_SLIME_KING };
    return {
        enemy: { ...lootPinata, hp: lootPinata.maxHp },
        winner: null,
        battleLog: [{ id: crypto.randomUUID(), message: `¡Has invocado un ${lootPinata.name}!` }],
        isPlayerTurn: true,
    };
};

export function useBattleLogic(
    personaje: Personaje,
    updatePersonajeState: (updater: (p: Personaje) => Personaje) => void
) {
    const [battleState, setBattleState] = useState(() => getInitialBattleState());
    const { enemy, battleLog, winner, isPlayerTurn } = battleState;
    
    // Ritual de Restauración: Asegura que cada batalla nueva comience con HP completo.
    useEffect(() => {
        updatePersonajeState(p => {
            let needsUpdate = false;
            const newStats = { ...p.statsDerivadas };

            if (newStats.hpActual < newStats.hpMax) {
                newStats.hpActual = newStats.hpMax;
                needsUpdate = true;
            }
             if (newStats.manaActual < newStats.manaMax) {
                newStats.manaActual = newStats.manaMax;
                needsUpdate = true;
            }
            if (newStats.energiaActual < newStats.energiaMax) {
                newStats.energiaActual = newStats.energiaMax;
                needsUpdate = true;
            }

            if (needsUpdate) {
                const { stats } = recalculateStats({ ...p, statsDerivadas: newStats });
                return { ...p, statsDerivadas: stats };
            }
            return p;
        });

        setBattleState(prev => {
            if (prev.enemy && prev.enemy.hp < prev.enemy.maxHp) {
                return {
                    ...prev,
                    enemy: { ...prev.enemy, hp: prev.enemy.maxHp }
                };
            }
            return prev;
        });

    }, []); // Se ejecuta una sola vez cuando el componente se monta.

    const addBattleLog = useCallback((message: string) => {
        setBattleState(prev => ({ ...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog] }));
    }, []);
    
    const handleBattleEnd = useCallback((result: BattleResult) => {
        if (result.result === 'win' && enemy?.battleRewards) {
            updatePersonajeState(p => {
                const { xpGained, codexGained, loot } = enemy.battleRewards;
                let p_copy = JSON.parse(JSON.stringify(p));

                p_copy.xp += xpGained;
                p_copy.codex += codexGained;

                loot.forEach((item: EquipmentItem | InventoryItem) => {
                    const itemCopy = JSON.parse(JSON.stringify(item));
                    if ('stats' in itemCopy) {
                         const possessedItemIds = new Set([
                            ...Object.values(p_copy.equipo).filter(Boolean).map((i: any) => i!.id),
                            ...p_copy.inventario.equipamiento.map((i: any) => i.id),
                            ...p_copy.inventario.otro.map((i: any) => i.id)
                        ]);
                        if (possessedItemIds.has(itemCopy.id)) {
                            p_copy.inventario.otro.push(itemCopy);
                        } else {
                            p_copy.inventario.equipamiento.push(itemCopy);
                        }
                    } else { 
                        const category = itemCopy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                        const existing = p_copy.inventario[category].find((i: any) => i.id === itemCopy.id);
                        if (existing) {
                            existing.cantidad += itemCopy.cantidad;
                        } else {
                            p_copy.inventario[category].push(itemCopy);
                        }
                    }
                });
                
                const { stats } = recalculateStats(p_copy);
                return { ...p_copy, statsDerivadas: stats };
            });
        } 
    }, [enemy, updatePersonajeState]);

    const handlePlayerAttack = useCallback(() => {
        if (!isPlayerTurn || !enemy || winner || !personaje) return;

        const diceRoll = Math.floor(Math.random() * 7) + 1;
        const baseDamage = personaje.statsDerivadas.ataqueFisico;
        let damage = 0;
        let attackType = '';

        if (diceRoll <= 4) { damage = baseDamage; attackType = 'un golpe de prueba'; }
        else if (diceRoll <= 6) { damage = Math.floor(baseDamage * 1.5); attackType = 'un potente golpe de prueba'; }
        else { damage = baseDamage * 2; attackType = '¡un GOLPE CRÍTICO de prueba!'; }

        const newEnemyHp = Math.max(0, enemy.hp - damage);
        addBattleLog(`> Atacas con ${attackType} e infliges ${damage} de daño a ${enemy.name}.`);

        if (newEnemyHp <= 0) {
            addBattleLog(`> ¡Has derrotado a ${enemy.name}!`);
            setBattleState(prev => ({ ...prev, enemy: { ...prev.enemy!, hp: 0 }, winner: 'player' }));
            handleBattleEnd({ result: 'win' });
        } else {
            setBattleState(prev => ({ ...prev, enemy: { ...prev.enemy!, hp: newEnemyHp }, isPlayerTurn: false }));
        }
    }, [isPlayerTurn, winner, personaje, enemy, addBattleLog, handleBattleEnd]);

    const handlePlayerDefend = useCallback(() => {
        if (!isPlayerTurn || !enemy || winner) return;
        addBattleLog('> Te preparas para el siguiente ataque.');
        setBattleState(prev => ({ ...prev, isPlayerTurn: false }));
    }, [isPlayerTurn, enemy, winner, addBattleLog]);

    const handleRestartBattle = useCallback(() => {
        // Restaura la salud del personaje a su máximo
        updatePersonajeState(p => {
             const restoredStats = {
                ...p.statsDerivadas,
                hpActual: p.statsDerivadas.hpMax,
                manaActual: p.statsDerivadas.manaMax,
                energiaActual: p.statsDerivadas.energiaMax,
            };
            const { stats } = recalculateStats({ ...p, statsDerivadas: restoredStats });
            return { ...p, statsDerivadas: stats };
        });

        // Restaura el estado de la batalla (enemigo, log, etc.)
        setBattleState(getInitialBattleState());
    }, [updatePersonajeState]);
    
    // Turno del enemigo
    useEffect(() => {
        if (isPlayerTurn === false && winner === null && enemy && personaje) {
            const enemyTurnTimeout = setTimeout(() => {
                const damage = 10;
                
                updatePersonajeState(p => {
                    if (!p) return p;
                     const newHp = Math.max(0, p.statsDerivadas.hpActual - damage);
                    if (newHp <= 0) {
                        addBattleLog('> Has sido derrotado. Fin de la simulación.');
                        setBattleState(prev => ({ ...prev, winner: 'enemy' }));
                        handleBattleEnd({ result: 'lose' });
                    } else {
                        setBattleState(prev => ({ ...prev, isPlayerTurn: true }));
                    }

                     const newStats = {
                        ...p.statsDerivadas,
                        hpActual: newHp
                    };
                    const { stats } = recalculateStats({ ...p, statsDerivadas: newStats });
                    return { ...p, statsDerivadas: stats };
                });

                addBattleLog(`> ${enemy.name} te ataca e inflige ${damage} de daño.`);

            }, 1500);
            return () => clearTimeout(enemyTurnTimeout);
        }
    }, [isPlayerTurn, winner, enemy, personaje, addBattleLog, updatePersonajeState, handleBattleEnd]);


    return {
        enemy: battleState.enemy,
        battleLog: battleState.battleLog,
        winner: battleState.winner,
        isPlayerTurn: battleState.isPlayerTurn,
        handlePlayerAttack,
        handlePlayerDefend,
        handleRestartBattle,
    };
}
