/**
 * @fileOverview Papiro de Lógica de Habilidades (Simulación).
 * Este hook encapsula toda la lógica de aprendizaje, mejora y equipamiento de habilidades.
 * AHORA incluye la lógica de evolución de habilidades.
 */
'use client';

import { useCallback } from 'react';
import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { useNotification } from '@/hooks/useNotification';
import { ALL_SKILLS_MAP, ALL_SKILL_CHOICES } from '@/lib/data/test/skills';

export function useSkillLogic(
    updatePersonajeState: (updater: (p: Personaje) => Personaje) => void
) {
    const { notify } = useNotification();

    const checkForEvolution = useCallback((skillDef: Habilidad, learnedSkill: HabilidadAprendida, currentState: Personaje) => {
        let evolved = false;
        let evolution: string | null = null;
        let newState = currentState;
        let newSkillLevel = learnedSkill.nivelMaestria;

        if (skillDef.evoluciones && learnedSkill.nivelMaestria >= skillDef.evoluciones.nivelMaestriaRequerido) {
            const nextSkillId = skillDef.evoluciones.siguienteHabilidadId;
            const nextSkillDef = ALL_SKILLS_MAP[nextSkillId];
            if (nextSkillDef) {
                newState = JSON.parse(JSON.stringify(newState)); // Deep copy
                newState.habilidadesAprendidas = newState.habilidadesAprendidas.filter(
                    (h: HabilidadAprendida) => h.habilidadId !== skillDef.id
                );
                newState.habilidadesAprendidas.push({
                    habilidadId: nextSkillId,
                    nivelMaestria: 1,
                    xpMaestria: 0,
                    xpProximoNivelMaestria: 100,
                });
                const equippedIndex = newState.habilidadesEquipadas.findIndex(
                    (h: HabilidadAprendida | null) => h?.habilidadId === skillDef.id
                );
                if (equippedIndex !== -1) {
                    newState.habilidadesEquipadas[equippedIndex] = { ...newState.habilidadesEquipadas[equippedIndex], habilidadId: nextSkillId, nivelMaestria: 1 };
                }
                
                evolution = nextSkillDef.nombre;
                evolved = true;
                newSkillLevel = 1;
                notify({ title: "¡Evolución de Habilidad!", description: `${skillDef.nombre} ha evolucionado a ${nextSkillDef.nombre}.` });
            }
        }
        return { evolved, evolution, newState, newSkillLevel };
    }, [notify]);


    const handleMasteryUpgrade = useCallback((skillId: string) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];

            if (!learnedSkill || !skillDef) return p_copy;
            
            const maxLevel = skillDef.maestria.efectosPorNivel.valor?.length || 1;
            if (learnedSkill.nivelMaestria < maxLevel) {
                learnedSkill.nivelMaestria++;
                notify({ title: "Maestría Aumentada (Prueba)", description: `${skillDef.nombre} ahora es Nivel ${learnedSkill.nivelMaestria}` });

                // Comprobar evolución aquí también
                const { evolved, newState } = checkForEvolution(skillDef, learnedSkill, p_copy);
                if (evolved) {
                    return newState;
                }
            } else {
                 notify({ variant: 'destructive', title: 'Nivel Máximo', description: 'Ya has alcanzado el máximo nivel de maestría para esta habilidad.' });
            }

            return p_copy;
        });
    }, [updatePersonajeState, notify, checkForEvolution]);

    const handleMasteryDowngrade = useCallback((skillId: string) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!learnedSkill || !skillDef || learnedSkill.nivelMaestria <= 1) return p_copy;
            
            learnedSkill.nivelMaestria--;
            notify({ title: "Maestría Reducida (Prueba)", description: `${skillDef.nombre} ahora es Nivel ${learnedSkill.nivelMaestria}` });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleLearnSkill = useCallback((skill: Habilidad, level: string | number) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillDef = ALL_SKILLS_MAP[skill.id];
            if (!skillDef) return p_copy;

            const classChoices = ALL_SKILL_CHOICES[p_copy.clase as keyof typeof ALL_SKILL_CHOICES] || {};
            const tierSkills = classChoices[level as number] || [];
            const hasLearnedFromTier = tierSkills.some(s => p_copy.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === s.id));
            const levelNum = typeof level === 'string' ? parseInt(level, 10) : level;
            
            let cost = 0;
            if (hasLearnedFromTier) {
                if (skillDef.esUltimate) {
                    if ((levelNum === 5 && p_copy.clase === 'Novato')) { cost = 5; }
                    else if (levelNum === 10) { cost = 10; }
                    else if (levelNum === 20) { cost = 20; }
                    else { cost = 1; }
                } else {
                     cost = 1;
                }
            }

            if (p_copy.job.puntosJob < cost) {
                notify({ variant: 'destructive', title: 'Puntos de Job Insuficientes', description: `Necesitas ${cost} PJ para aprender esta habilidad.` });
                return p_copy;
            }
            p_copy.job.puntosJob -= cost;

            const newLearnedSkill: HabilidadAprendida = {
                habilidadId: skill.id,
                nivelMaestria: 1,
                xpMaestria: 0,
                xpProximoNivelMaestria: 100,
            };

            if (skillDef.tipo === 'Pasiva' && skillDef.esUltimate) {
                const currentUltimatePassive = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => {
                    const existingSkillDef = ALL_SKILLS_MAP[h.habilidadId];
                    return existingSkillDef && existingSkillDef.esUltimate;
                });

                if (currentUltimatePassive) {
                    const oldSkillDef = ALL_SKILLS_MAP[currentUltimatePassive.habilidadId];
                    p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter(
                        (h: HabilidadAprendida) => h.habilidadId !== currentUltimatePassive.habilidadId
                    );
                     if (oldSkillDef) {
                        notify({ title: "Pasiva Ultimate Reemplazada", description: `Se ha desequipado '${oldSkillDef.nombre}' para equipar '${skillDef.nombre}'.` });
                    }
                }
                p_copy.habilidadesPasivasEquipadas.push(newLearnedSkill);
            } else if (skillDef.tipo === 'Pasiva') {
                 p_copy.habilidadesPasivasEquipadas.push(newLearnedSkill);
            }
            
            p_copy.habilidadesAprendidas.push(newLearnedSkill);
            
            const notificationDescription = cost > 0
                ? `Has aprendido: ${skill.nombre} (Coste: ${cost} PJ)`
                : `Has aprendido: ${skill.nombre}`;
            
            notify({ title: "Habilidad Aprendida", description: notificationDescription });
            
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleUpgradeSkill = useCallback((skillId: string, amount: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];

            if (!learnedSkill || !skillDef) return p_copy;
            
            const maxLevel = skillDef.maestria.efectosPorNivel.valor?.length || 1;
            
            for (let i = 0; i < amount; i++) {
                const currentLevelIndex = learnedSkill.nivelMaestria - 1;
                if (learnedSkill.nivelMaestria >= maxLevel) {
                     notify({ variant: 'destructive', title: 'Mejora Fallida', description: 'La habilidad ya está al máximo nivel.' });
                     break;
                };

                const costForThisLevel = skillDef.maestria.costeMejora[currentLevelIndex];
                if (costForThisLevel === undefined) break;

                if (p_copy.job.puntosJob >= costForThisLevel) {
                    learnedSkill.nivelMaestria++;
                     p_copy.job.puntosJob -= costForThisLevel;
                } else {
                     notify({ variant: 'destructive', title: 'Mejora Fallida', description: 'No tienes suficientes Puntos de Job.' });
                    break;
                }
            }

            if (skillDef.tipo === 'Pasiva') {
                const passiveInState = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
                if(passiveInState) passiveInState.nivelMaestria = learnedSkill.nivelMaestria;
            }

            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleDowngradeSkill = useCallback((skillId: string) => {
         updatePersonajeState(p => {
            const learnedSkill = p.habilidadesAprendidas.find(h => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!learnedSkill || !skillDef || learnedSkill.nivelMaestria <= 1) return p;

            const refundCost = skillDef.maestria.costeMejora[learnedSkill.nivelMaestria - 2];
            
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillInState = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            skillInState.nivelMaestria--;
            p_copy.job.puntosJob += refundCost;
            
            if (skillDef.tipo === 'Pasiva') {
                const passiveInState = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
                if(passiveInState) passiveInState.nivelMaestria = skillInState.nivelMaestria;
            }

            notify({ title: "Habilidad Degradada", description: `Has recuperado ${refundCost} PJ de ${skillDef.nombre}.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleForgetSkill = useCallback((skillId: string, choiceLevel: string | number) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillToForget = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            if (!skillToForget) return p_copy;

            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!skillDef) return p_copy;
            
            const classChoices = ALL_SKILL_CHOICES[p_copy.clase as keyof typeof ALL_SKILL_CHOICES] || {};
            const tierSkills = classChoices[choiceLevel as number] || [];
            const learnedInTier = tierSkills.filter(skill => p_copy.habilidadesAprendidas.some(h => h.habilidadId === skill.id));
            const wasSecondChoice = learnedInTier.length > 1;

            let totalRefund = 0;
             if (wasSecondChoice) {
                const levelNum = typeof choiceLevel === 'string' ? parseInt(choiceLevel, 10) : choiceLevel;
                if(skillDef.tipo === 'Ultimate' || skillDef.esUltimate) {
                    if ((levelNum === 5 && p_copy.clase === 'Novato')) { totalRefund += 5; }
                    else if (levelNum === 10) { totalRefund += 10; }
                    else if (levelNum === 20) { totalRefund += 20; }
                    else { totalRefund += 1; }
                } else {
                     totalRefund += 1;
                }
            }
            
            for(let i=0; i < skillToForget.nivelMaestria - 1; i++) {
                totalRefund += skillDef.maestria.costeMejora[i] || 0;
            }

            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
            p_copy.habilidadesEquipadas = p_copy.habilidadesEquipadas.map((h: HabilidadAprendida | null) => h?.habilidadId === skillId ? null : h);
            p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
            p_copy.job.puntosJob += totalRefund;
            
            notify({ title: "Habilidad Olvidada", description: `Has olvidado ${skillDef?.nombre} y recuperado ${totalRefund} PJ.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleEquipSkill = useCallback((skill: HabilidadAprendida) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            
            if (p_copy.habilidadesEquipadas.some((s: HabilidadAprendida | null) => s?.habilidadId === skill.habilidadId)) {
                notify({ variant: 'destructive', title: 'Habilidad ya equipada' });
                return p_copy;
            }

            const freeSlotIndex = p_copy.habilidadesEquipadas.findIndex((s: HabilidadAprendida | null) => s === null);
            
            if (freeSlotIndex !== -1) {
                p_copy.habilidadesEquipadas[freeSlotIndex] = skill;
                notify({ title: "Habilidad Equipada", description: `${ALL_SKILLS_MAP[skill.habilidadId]?.nombre} equipada en la ranura ${freeSlotIndex + 1}.` });
            } else {
                notify({ variant: 'destructive', title: 'Sin Ranuras Libres', description: 'Desequipa una habilidad para hacer espacio.' });
            }
            
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleUnequipSkill = useCallback((slotIndex: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillToUnequip = p_copy.habilidadesEquipadas[slotIndex];
            if (skillToUnequip) {
                p_copy.habilidadesEquipadas[slotIndex] = null;
                notify({ title: "Habilidad Desequipada", description: `${ALL_SKILLS_MAP[skillToUnequip.habilidadId]?.nombre} desequipada.` });
            }
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    return {
        handleLearnSkill,
        handleUpgradeSkill,
        handleDowngradeSkill,
        handleForgetSkill,
        handleEquipSkill,
        handleUnequipSkill,
        handleMasteryUpgrade,
        handleMasteryDowngrade,
        checkForEvolution,
    };
}
