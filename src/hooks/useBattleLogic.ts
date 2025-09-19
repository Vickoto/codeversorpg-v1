/**
 * @fileOverview Este hook encapsula toda la lógica de gestión de una batalla de entrenamiento.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, Enemy, BattleLogEntry, BattleResult } from '@/lib/types';
import { SYNTAX_SLIME_KING } from '@/lib/data/monsters';

// Estado inicial para una batalla
const getInitialBattleState = (personaje: Personaje) => {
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
    const [battleState, setBattleState] = useState(() => getInitialBattleState(personaje));
    const { enemy, battleLog, winner, isPlayerTurn } = battleState;

    const addBattleLog = useCallback((message: string) => {
        setBattleState(prev => ({ ...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog] }));
    }, []);
    
    const resetBattle = useCallback(() => {
        setBattleState(getInitialBattleState(personaje));
    }, [personaje]);

    useEffect(() => {
        if (winner && personaje) {
            // La batalla terminó. No hacemos nada aquí, pero esperamos una acción externa
            // como que el usuario navegue fuera y vuelva, lo que debería disparar un reinicio.
        } else if (!winner && battleState.winner) {
            // Esto detecta que acabamos de salir de un estado 'ganado' y ahora estamos en uno 'no ganado'
            // lo que implica que se está iniciando una nueva batalla.
             resetBattle();
        }
    }, [winner, personaje, resetBattle, battleState.winner]);

    const handleBattleEnd = useCallback((result: BattleResult) => {
        if (result.result === 'win') {
            updatePersonajeState(p => {
                if (!enemy?.battleRewards) return p;
                const { xpGained, codexGained, loot } = enemy.battleRewards;
                let p_copy = JSON.parse(JSON.stringify(p));

                p_copy.xp += xpGained;
                p_copy.codex += codexGained;

                loot.forEach((item: any) => {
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
                    } else { // Es un InventoryItem
                        const category = itemCopy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                        const existing = p_copy.inventario[category].find((i: any) => i.id === itemCopy.id);
                        if (existing) {
                            existing.cantidad += itemCopy.cantidad;
                        } else {
                            p_copy.inventario[category].push(itemCopy);
                        }
                    }
                });

                return p_copy;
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
            addBattleLog(`> ¡Has derrotado a ${enemy.name}! ¡VICTORIA!`);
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
    
    // Turno del enemigo
    useEffect(() => {
        if (isPlayerTurn === false && winner === null && enemy && personaje) {
            const enemyTurnTimeout = setTimeout(() => {
                const damage = 10;
                addBattleLog(`> ${enemy.name} te ataca e inflige ${damage} de daño.`);
                
                updatePersonajeState(p => {
                    const newHp = Math.max(0, p.statsDerivadas.hpActual - damage);
                    return { ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: newHp } };
                });

                if (personaje.statsDerivadas.hpActual - damage <= 0) {
                    addBattleLog('> Has sido derrotado. Fin de la simulación.');
                    setBattleState(prev => ({ ...prev, winner: 'enemy', isPlayerTurn: false }));
                    handleBattleEnd({ result: 'lose' });
                } else {
                     setBattleState(prev => ({ ...prev, isPlayerTurn: true }));
                }

            }, 1500);
            return () => clearTimeout(enemyTurnTimeout);
        }
    }, [isPlayerTurn, winner, enemy, personaje, addBattleLog, updatePersonajeState, handleBattleEnd]);

    // Lógica para detectar si hay que reiniciar la batalla al entrar en la página
    useEffect(() => {
        const battleWasWon = battleState.winner === 'player';
        if (battleWasWon) {
             const newBattleTimeout = setTimeout(() => {
                resetBattle();
            }, 500); // Pequeño delay para que el usuario pueda ver el estado final antes de reiniciar
            return () => clearTimeout(newBattleTimeout);
        }
    }, [battleState.winner, resetBattle]);


    return {
        enemy: battleState.enemy,
        battleLog: battleState.battleLog,
        winner: battleState.winner,
        isPlayerTurn: battleState.isPlayerTurn,
        handlePlayerAttack,
        handlePlayerDefend,
    };
}
