/**
 * @fileOverview Este hook encapsula toda la lógica de gestión de una batalla.
 * Será usado exclusivamente por el RpgDashboard en el MUNDO REAL.
 */

'use client';
 
import { useState, useCallback } from 'react';
import type { Personaje, Enemy, BattleLogEntry, BattleResult, InventoryItem, EquipmentItem } from '@/lib/types';
import { useNotification } from './useNotification';
import { LOGROS } from '@/lib/data/logros/logros';

export function useBattleLogic(
    personaje: Personaje, 
    updatePersonajeState: (updater: (p: Personaje) => Personaje) => void
) {
    const { notify } = useNotification();
    const [enemy, setEnemy] = useState<Enemy | null>(null);
    const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
    const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);

    const startBattle = useCallback((enemyToFight: Enemy) => {
        setEnemy({ ...enemyToFight, hp: enemyToFight.maxHp });
        setBattleLog([{ id: crypto.randomUUID(), message: `¡Un ${enemyToFight.name} salvaje aparece!` }]);
        setWinner(null);
        setIsPlayerTurn(true);
    }, []);

    const addBattleLog = useCallback((message: string) => {
        setBattleLog(prev => [{ id: crypto.randomUUID(), message }, ...prev]);
    }, []);
    
    const handleBattleEnd = useCallback((result: BattleResult, currentEnemy: Enemy) => {
        if (result.result === 'win' && currentEnemy.battleRewards) {
            updatePersonajeState(p => {
                if (!p) return p;
                const { xpGained, codexGained, loot } = currentEnemy.battleRewards!;
                let p_copy = JSON.parse(JSON.stringify(p));
                p_copy.xp += xpGained;
                p_copy.codex += codexGained;

                notify({ title: `¡Victoria!`, description: `Has ganado ${xpGained} XP y ${codexGained} Codex.` });
                
                const bossAchievementId = `DEFEAT_${currentEnemy.id.replace(/-/g, '_').toUpperCase()}`;
                if (LOGROS[bossAchievementId] && !p_copy.logros.includes(bossAchievementId)) {
                    p_copy.logros.push(bossAchievementId);
                    notify({ title: '¡Logro Desbloqueado!', description: LOGROS[bossAchievementId].descripcion });
                }

                loot.forEach((item: EquipmentItem | InventoryItem) => {
                    // ... (lógica de loot existente)
                });
                
                return p_copy;
            });
        }
    }, [updatePersonajeState, notify]);


    // Aquí irían handlePlayerAttack, handlePlayerDefend, la lógica del turno del enemigo, etc.
    // que interactuarían con `updatePersonajeState` para persistir los cambios.

    return {
        enemy,
        battleLog,
        winner,
        isPlayerTurn,
        startBattle,
        // ... otras funciones de batalla
    };
}
