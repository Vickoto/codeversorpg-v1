/**
 * @fileOverview Este hook encapsula toda la lógica de gestión de una batalla de entrenamiento.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { LOGROS } from '@/lib/data/logros/logros';
import { SYNTAX_SLIME_KING } from '@/lib/data/monsters';
import type { Personaje, Enemy, BattleLogEntry, BattleResult, EquipmentItem, InventoryItem } from '@/lib/types';
import { recalculateStats } from '@/lib/stats';


// Estado inicial para una batalla
const getInitialBattleState = (initialPersonaje: Personaje | null) => {
    if (!initialPersonaje) {
        return { enemy: null, battleLog: [], winner: null, isPlayerTurn: true, personaje: null };
    }
    const lootPinata: Enemy = SYNTAX_SLIME_KING;

    const personajeCopy = JSON.parse(JSON.stringify(initialPersonaje));
    const { stats: maxStats } = recalculateStats(personajeCopy);
    personajeCopy.statsDerivadas.hpActual = maxStats.hpMax;
    personajeCopy.statsDerivadas.energiaActual = maxStats.energiaMax;
    personajeCopy.statsDerivadas.manaActual = maxStats.manaMax;
    
    return {
        enemy: lootPinata,
        winner: null,
        battleLog: [{ id: crypto.randomUUID(), message: `¡Has invocado un ${lootPinata.name}!` }],
        isPlayerTurn: true,
        personaje: personajeCopy,
    };
};

export function useBattleLogic(
  initialPersonaje: Personaje | null,
  updatePersonajeState: (updater: (p: Personaje) => Personaje | null) => void,
) {
  const { toast } = useToast();
  
  const [battleState, setBattleState] = useState(() => {
    const savedState = typeof window !== 'undefined' ? sessionStorage.getItem('trainingBattleState') : null;
    if (savedState) {
        const parsed = JSON.parse(savedState);
        // Si la batalla anterior terminó, empezamos una nueva.
        // También verificamos si el personaje inicial está disponible para crear el nuevo estado.
        if (parsed.winner && initialPersonaje) {
            return getInitialBattleState(initialPersonaje);
        }
        return parsed;
    }
    return getInitialBattleState(initialPersonaje);
  });

  const { enemy, battleLog, winner, isPlayerTurn, personaje } = battleState;
  
  useEffect(() => {
    // Si no hay personaje en el estado de batalla, pero el personaje inicial ya está listo,
    // es hora de inicializar el estado de la batalla.
    if (!personaje && initialPersonaje) {
        setBattleState(getInitialBattleState(initialPersonaje));
    }
  }, [initialPersonaje, personaje]);

  useEffect(() => {
    // Guardar en sessionStorage solo si la batalla está en curso
    if (personaje && enemy && winner === null) {
        sessionStorage.setItem('trainingBattleState', JSON.stringify(battleState));
    }
  }, [battleState, personaje, enemy, winner]);

  const addBattleLog = useCallback((message: string) => {
    setBattleState(prev => ({...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog]}));
  }, []);

  const handleBattleEnd = useCallback((result: BattleResult) => {
    if (!personaje || !enemy) return;

    if (result.result === 'win') {
        const { xpGained, codexGained, loot } = enemy.battleRewards || { xpGained: 0, codexGained: 0, loot: []};
        
        updatePersonajeState(p => {
            if (!p) return p;
            let p_copy = JSON.parse(JSON.stringify(p));
            const hasAchievement = p_copy.logros.includes(LOGROS.PRIMERA_VICTORIA.id);
            let leveledUp = false;

            const newXp = p_copy.xp + xpGained;
            if (newXp >= p_copy.xpSiguienteNivel) {
                leveledUp = true;
                p_copy.nivel += 1;
                p_copy.xp = newXp - p_copy.xpSiguienteNivel;
                p_copy.xpSiguienteNivel = Math.floor(p_copy.xpSiguienteNivel * 1.5);
                p_copy.puntosDisponibles += 3;
            } else {
                p_copy.xp = newXp;
            }
            
            p_copy.codex += codexGained;
            
            loot.forEach((item: EquipmentItem | InventoryItem) => {
                const itemCopy = JSON.parse(JSON.stringify(item));
                 if ('stats' in itemCopy) {
                    const possessedItemIds = new Set([
                        ...Object.values(p_copy.equipo).filter(Boolean).map((i: any) => i!.id),
                        ...p_copy.inventario.equipamiento.map((i: EquipmentItem) => i.id),
                        ...p_copy.inventario.otro.map((i: EquipmentItem) => i.id)
                    ]);
                     if (possessedItemIds.has(itemCopy.id)) {
                        p_copy.inventario.otro.push(itemCopy as EquipmentItem);
                    } else {
                        p_copy.inventario.equipamiento.push(itemCopy as EquipmentItem);
                    }
                } else {
                    const category = itemCopy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                    const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemCopy.id);
                    if (existing) {
                        existing.cantidad += (itemCopy as InventoryItem).cantidad;
                    } else {
                        p_copy.inventario[category].push(itemCopy as InventoryItem);
                    }
                }
            });

            if (!hasAchievement) p_copy.logros = [...p_copy.logros, LOGROS.PRIMERA_VICTORIA.id];
            
            if (xpGained > 0 || codexGained > 0) toast({ title: "Recompensas Obtenidas", description: `+${xpGained} XP | +${codexGained} Codex` });
            loot.forEach(item => toast({ title: "Botín Encontrado", description: `Has obtenido: ${item.nombre}` }));
            if(leveledUp) toast({ title: "¡Has Subido de Nivel!", description: `Alcanzaste el Nivel ${p_copy.nivel}.` });
            if (!hasAchievement) toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMERA_VICTORIA.descripcion });

            return p_copy;
        });

    } else { // LOSE
         toast({ variant: "destructive", title: "Has sido derrotado", description: "El maniquí se reinicia." });
    }
  }, [personaje, enemy, updatePersonajeState, toast]);


  const handlePlayerAttack = useCallback(() => {
    if (!isPlayerTurn || !enemy || winner || !personaje) return;
    
    const diceRoll = Math.floor(Math.random() * 7) + 1;
    const baseDamage = personaje.statsDerivadas.ataqueFisico; 
    let damage = 0;
    let attackType = '';

    if (diceRoll <= 4) {
      damage = baseDamage;
      attackType = 'un golpe de prueba';
    } else if (diceRoll <= 6) {
      damage = Math.floor(baseDamage * 1.5);
      attackType = 'un potente golpe de prueba';
    } else {
      damage = baseDamage * 2;
      attackType = '¡un GOLPE CRÍTICO de prueba!';
    }
    
    const newEnemyHp = Math.max(0, enemy.hp - damage);
    addBattleLog(`> Atacas con ${attackType} e infliges ${damage} de daño a ${enemy.name}.`);

    if (newEnemyHp <= 0) {
      addBattleLog(`> ¡Has derrotado a ${enemy.name}! ¡VICTORIA!`);
      setBattleState(prev => ({ ...prev, enemy: { ...prev.enemy!, hp: 0 }, winner: 'player', isPlayerTurn: false }));
      handleBattleEnd({ result: 'win' });
    } else {
      setBattleState(prev => ({...prev, enemy: { ...prev.enemy!, hp: newEnemyHp }, isPlayerTurn: false }));
    }
  }, [isPlayerTurn, winner, personaje, enemy, addBattleLog, handleBattleEnd]);

  const handlePlayerDefend = useCallback(() => {
    if (!isPlayerTurn || !enemy || winner) return;
    addBattleLog('> Te preparas para el siguiente ataque.');
    setBattleState(prev => ({...prev, isPlayerTurn: false }));
  }, [isPlayerTurn, enemy, winner, addBattleLog]);

  useEffect(() => {
    if (personaje && personaje.statsDerivadas.hpActual <= 0 && winner === null) {
        addBattleLog('> Has sido derrotado. Fin de la simulación.');
        setBattleState(prev => ({ ...prev, winner: 'enemy', isPlayerTurn: false }));
        handleBattleEnd({result: 'lose'});
    }
  }, [personaje, winner, addBattleLog, handleBattleEnd]);

  useEffect(() => {
    if (isPlayerTurn === false && winner === null && enemy && personaje) {
      const enemyTurnTimeout = setTimeout(() => {
        const damage = 10;
        addBattleLog(`> ${enemy.name} te ataca e inflige ${damage} de daño.`);
        
        setBattleState(prev => {
            if (!prev.personaje) return prev;
            const newHp = Math.max(0, prev.personaje.statsDerivadas.hpActual - damage);
            const newPersonajeState = {
                ...prev.personaje,
                statsDerivadas: { ...prev.personaje.statsDerivadas, hpActual: newHp }
            };
            return {
                ...prev,
                personaje: newPersonajeState,
                isPlayerTurn: true
            };
        });

      }, 1500);
      return () => clearTimeout(enemyTurnTimeout);
    }
  }, [isPlayerTurn, winner, enemy, personaje, addBattleLog]);

  return {
    enemy: battleState.enemy,
    battleLog: battleState.battleLog,
    winner: battleState.winner,
    isPlayerTurn: battleState.isPlayerTurn,
    personaje: battleState.personaje,
    handlePlayerAttack,
    handlePlayerDefend,
  };
}
