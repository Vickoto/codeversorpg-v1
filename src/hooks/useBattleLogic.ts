/**
 * @fileOverview Este hook encapsula toda la lógica de gestión de una batalla de entrenamiento.
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import type { Personaje, Enemy, BattleLogEntry, BattleResult, EquipmentItem, InventoryItem } from '@/lib/types';
import { SYNTAX_SLIME_KING } from '@/lib/data/monsters';
import { useToast } from './use-toast';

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
    const { toast } = useToast();
    const [battleState, setBattleState] = useState(() => getInitialBattleState());
    const { enemy, battleLog, winner, isPlayerTurn } = battleState;

    const addBattleLog = useCallback((message: string) => {
        setBattleState(prev => ({ ...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog] }));
    }, []);
    
    const handleBattleEnd = useCallback((result: BattleResult) => {
        if (result.result === 'win' && enemy?.battleRewards) {
            toast({ title: "¡VICTORIA!", description: "Has derrotado al enemigo." });
            updatePersonajeState(p => {
                const { xpGained, codexGained, loot } = enemy.battleRewards;
                let p_copy = JSON.parse(JSON.stringify(p));

                p_copy.xp += xpGained;
                p_copy.codex += codexGained;

                toast({ title: "Recompensas", description: `Has ganado ${xpGained} XP y ${codexGained} Codex.` });

                loot.forEach((item: EquipmentItem | InventoryItem) => {
                    const itemCopy = JSON.parse(JSON.stringify(item));
                    if ('stats' in itemCopy) { // Es un EquipmentItem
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
                        toast({ title: "Botín Obtenido", description: `Has conseguido: ${itemCopy.nombre}` });
                    } else { // Es un InventoryItem
                        const category = itemCopy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                        const existing = p_copy.inventario[category].find((i: any) => i.id === itemCopy.id);
                        if (existing) {
                            existing.cantidad += itemCopy.cantidad;
                        } else {
                            p_copy.inventario[category].push(itemCopy);
                        }
                        toast({ title: "Botín Obtenido", description: `Has conseguido: ${itemCopy.nombre} (x${itemCopy.cantidad})` });
                    }
                });

                return p_copy;
            });
        } else if (result.result === 'lose') {
             toast({ variant: 'destructive', title: "DERROTA", description: "Has sido vencido en combate." });
        }
    }, [enemy, updatePersonajeState, toast]);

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
            setBattleState(prev => ({ ...prev, enemy: { ...prev.enemy!, hp: 0 }, winner: 'player', isPlayerTurn: false }));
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
        updatePersonajeState(p => ({
            ...p,
            statsDerivadas: {
                ...p.statsDerivadas,
                hpActual: p.statsDerivadas.hpMax,
                manaActual: p.statsDerivadas.manaMax,
                energiaActual: p.statsDerivadas.energiaMax,
            }
        }));
        setBattleState(getInitialBattleState());
    }, [updatePersonajeState]);
    
    // Turno del enemigo
    useEffect(() => {
        if (isPlayerTurn === false && winner === null && enemy && personaje) {
            const enemyTurnTimeout = setTimeout(() => {
                const damage = 10;
                
                let newHp = Math.max(0, personaje.statsDerivadas.hpActual - damage);
                
                updatePersonajeState(p => {
                    if (!p) return p;
                    return {
                        ...p,
                        statsDerivadas: {
                            ...p.statsDerivadas,
                            hpActual: Math.max(0, p.statsDerivadas.hpActual - damage)
                        }
                    }
                });

                addBattleLog(`> ${enemy.name} te ataca e inflige ${damage} de daño.`);

                if (newHp <= 0) {
                    addBattleLog('> Has sido derrotado. Fin de la simulación.');
                    setBattleState(prev => ({ ...prev, winner: 'enemy' }));
                    handleBattleEnd({ result: 'lose' });
                } else {
                     setBattleState(prev => ({ ...prev, isPlayerTurn: true }));
                }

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
