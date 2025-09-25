/**
 * @fileOverview Papiro de Guerra (Simulación).
 * Este hook encapsula toda la lógica para una sesión de combate.
 * AHORA implementa el coste de Maná/Energía al usar habilidades.
 */

'use client';
 
import { useState, useCallback } from 'react';
import type { Personaje, Enemy, BattleLogEntry, Habilidad, HabilidadAprendida } from '@/lib/types';
import { useNotification } from '@/hooks/useNotification';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { calculateSkillDamage, getResourceGain } from '@/lib/combat';

export function useBattleLogic(
    personaje: Personaje | null, 
    totalAttributes: any,
    updatePersonajeState: (updater: (p: Personaje) => Personaje) => void
) {
    const { notify } = useNotification();
    const [enemy, setEnemy] = useState<Enemy | null>(null);
    const [isBattleArenaOpen, setIsBattleArenaOpen] = useState(false);
    const [battleLayouts, setBattleLayouts] = useState<Record<string, any>>({});
    const [isFamiliarActive, setIsFamiliarActive] = useState(false);
    const [familiarAttackCounter, setFamiliarAttackCounter] = useState(0);


    const handleStartBattle = useCallback(() => {
        if (!personaje || !enemy) {
            notify({ variant: 'destructive', title: 'Faltan Combatientes', description: 'Asegúrate de que tanto el héroe como el adversario estén listos.' });
            return;
        }
        setIsFamiliarActive(false);
        setFamiliarAttackCounter(0);
        setIsBattleArenaOpen(true);
    }, [personaje, enemy, notify]);

    const handleFleeBattle = useCallback(() => {
        setIsBattleArenaOpen(false);
        notify({title: "Retirada Táctica", description: "Has abandonado el combate."});
    }, [notify]);
    
    const handleSkillExecute = useCallback((skillId: string, targets: (Personaje | Enemy)[]) => {
        const battleLog: BattleLogEntry[] = [];
        const damageEvents: any[] = [];

        if (!personaje) return { damageEvents, battleLog };

        const skillDef = ALL_SKILLS_MAP[skillId];
        if (!skillDef) return { damageEvents, battleLog };
        
        // --- Comprobación y Consumo de Recursos ---
        let canAfford = true;
        if (skillDef.costeMana && personaje.statsDerivadas.manaActual < skillDef.costeMana) {
            notify({ variant: 'destructive', title: 'Maná Insuficiente' });
            canAfford = false;
        }
        if (skillDef.costeEnergia && personaje.statsDerivadas.energiaActual < skillDef.costeEnergia) {
            notify({ variant: 'destructive', title: 'Energía Insuficiente' });
            canAfford = false;
        }

        if (!canAfford) return { damageEvents: [], battleLog: [] };

        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            if (skillDef.costeMana) p_copy.statsDerivadas.manaActual -= skillDef.costeMana;
            if (skillDef.costeEnergia) p_copy.statsDerivadas.energiaActual -= skillDef.costeEnergia;
            return p_copy;
        });


        // --- Regeneración de Recursos por Ataque Básico ---
        const resourceGain = getResourceGain(personaje, skillDef);
        if (resourceGain) {
            updatePersonajeState(p => {
                let p_copy = JSON.parse(JSON.stringify(p));
                if (resourceGain.type === 'hp') p_copy.statsDerivadas.hpActual = Math.min(p_copy.statsDerivadas.hpMax, p_copy.statsDerivadas.hpActual + resourceGain.amount);
                if (resourceGain.type === 'mana') p_copy.statsDerivadas.manaActual = Math.min(p_copy.statsDerivadas.manaMax, p_copy.statsDerivadas.manaActual + resourceGain.amount);
                if (resourceGain.type === 'energia') p_copy.statsDerivadas.energiaActual = Math.min(p_copy.statsDerivadas.energiaMax, p_copy.statsDerivadas.energiaActual + resourceGain.amount);
                battleLog.push({ id: crypto.randomUUID(), message: `${p.nombre} recupera ${resourceGain.amount} de ${resourceGain.type === 'hp' ? 'vida' : resourceGain.type}.` });
                return p_copy;
            });
        }

        // Lógica de maestría y evolución
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            if (!learnedSkill || skillDef.tipo === 'Pasiva') return p_copy;

            const xpGainMapping: Record<number, number> = { 1: 10, 2: 8, 3: 6, 4: 5 };
            const xpGained = xpGainMapping[learnedSkill.nivelMaestria] || 4;
            learnedSkill.xpMaestria += xpGained;
            
            if (learnedSkill.xpMaestria >= learnedSkill.xpProximoNivelMaestria) {
                learnedSkill.nivelMaestria += 1;
                learnedSkill.xpMaestria = 0;
                const xpNextLevelMapping: Record<number, number> = { 2: 150, 3: 250, 4: 400 };
                learnedSkill.xpProximoNivelMaestria = xpNextLevelMapping[learnedSkill.nivelMaestria] || learnedSkill.xpProximoNivelMaestria;
                notify({title: '¡Maestría Mejorada!', description: `${skillDef.nombre} ha alcanzado el Nivel de Maestría ${learnedSkill.nivelMaestria}.`});

                if (skillDef.evoluciones && learnedSkill.nivelMaestria >= skillDef.evoluciones.nivelMaestriaRequerido) {
                    const nextSkillId = skillDef.evoluciones.siguienteHabilidadId;
                    const nextSkillDef = ALL_SKILLS_MAP[nextSkillId];
                    if (nextSkillDef) {
                        p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
                        p_copy.habilidadesAprendidas.push({
                            habilidadId: nextSkillId, nivelMaestria: 1, xpMaestria: 0, xpProximoNivelMaestria: 100,
                        });
                        const equippedIndex = p_copy.habilidadesEquipadas.findIndex((h: HabilidadAprendida | null) => h?.habilidadId === skillId);
                        if (equippedIndex !== -1) p_copy.habilidadesEquipadas[equippedIndex]!.habilidadId = nextSkillId;
                        notify({title: '¡EVOLUCIÓN!', description: `${skillDef.nombre} ha evolucionado a ${nextSkillDef.nombre}!`});
                    }
                }
            }
            return p_copy;
        });


        const learnedSkill = personaje.habilidadesAprendidas.find(h => h.habilidadId === skillId);
        
        // Lógica de ataque
        const damage = calculateSkillDamage(personaje, skillDef, learnedSkill, totalAttributes);
        battleLog.push({id: crypto.randomUUID(), message: `${personaje.nombre} usa ${skillDef.nombre}.`});
        targets.forEach(target => {
            damageEvents.push({ id: crypto.randomUUID(), amount: damage, type: 'damage-max', isPlayerTarget: 'userId' in target });
            battleLog.push({id: crypto.randomUUID(), message: `¡Inflige ${damage} de daño a ${'userId' in target ? target.nombre : target.name}!`});
        });

        return { damageEvents, battleLog };

    }, [personaje, totalAttributes, updatePersonajeState, notify]);
    
    const handleItemExecute = useCallback((itemId: string, targets: (Personaje | Enemy)[]) => {
      // Lógica para usar objetos
    }, []);

    return {
        enemy,
        setEnemy,
        isBattleArenaOpen,
        setIsBattleArenaOpen,
        battleLayouts,
        setBattleLayouts,
        handleStartBattle,
        handleFleeBattle,
        handleSkillExecute,
        handleItemExecute,
    };
}
