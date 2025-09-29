/**
 * @fileOverview Papiro de Lógica de Habilidades (Simulación).
 * Este hook encapsula toda la lógica de aprendizaje, mejora y equipamiento de habilidades.
 * v204.0: Se añade la función de reembolso de todos los Puntos de Job.
 */

'use client';

import { useCallback, useEffect } from 'react';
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
            
            const alreadyHasEvolution = currentState.habilidadesAprendidas.some(h => h.habilidadId === nextSkillId);

            if (nextSkillDef && !alreadyHasEvolution) {
                newState = JSON.parse(JSON.stringify(newState)); // Deep copy
                newState.habilidadesAprendidas.push({
                    habilidadId: nextSkillId,
                    nivelMaestria: 1,
                    xpMaestria: 0,
                    xpProximoNivelMaestria: 100,
                });
                
                evolution = nextSkillDef.nombre;
                evolved = true;
                notify({ title: "¡Evolución Desbloqueada!", description: `${skillDef.nombre} ha abierto el camino a ${nextSkillDef.nombre}.` });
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
            
            const maxLevel = skillDef.evoluciones?.nivelMaestriaRequerido || (skillDef.maestria.efectosPorNivel.valor?.length || 1);
            
            if (learnedSkill.nivelMaestria < maxLevel) {
                learnedSkill.nivelMaestria++;
                notify({ title: "Maestría Aumentada (Prueba)", description: `${skillDef.nombre} ahora es Nivel ${learnedSkill.nivelMaestria}` });

                // Comprobar evolución
                const { evolved, newState } = checkForEvolution(skillDef, learnedSkill, p_copy);
                if (evolved) {
                    return newState;
                }
            } else {
                 notify({ variant: 'destructive', title: 'Nivel Máximo', description: 'Ya has alcanzado el máximo nivel de maestría para esta forma.' });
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

    const handleLearnSkill = useCallback((skill: Habilidad, level: string | number, costOverride?: number) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillDef = ALL_SKILLS_MAP[skill.id];
            if (!skillDef) return p_copy;

            if (p.clase === 'Novato') {
                 const newLearnedSkill: HabilidadAprendida = {
                    habilidadId: skill.id,
                    nivelMaestria: Math.min(p_copy.job.nivelJob, 5), // Asigna el nivel de maestría correcto
                    xpMaestria: 0,
                    xpProximoNivelMaestria: 100,
                };
                p_copy.habilidadesAprendidas.push(newLearnedSkill);
                notify({ title: "Habilidad Aprendida", description: `Has aprendido: ${skill.nombre}` });
                return p_copy;
            }
            
            let cost = costOverride ?? 0;
            if (costOverride === undefined) {
                const classChoices = ALL_SKILL_CHOICES[p_copy.clase as keyof typeof ALL_SKILL_CHOICES] || {};
                const tierSkills = classChoices[level as number] || [];
                const hasLearnedFromTier = tierSkills.some(s => p_copy.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === s.id));

                if (hasLearnedFromTier) {
                    if (skillDef.tipo === 'Pasiva') {
                        cost = 1;
                    }
                }
            }
            
            if (cost > 0 && p_copy.job.puntosJob < cost) {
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
            
            p_copy.habilidadesAprendidas.push(newLearnedSkill);

            // *** LEY DE EQUIPAMIENTO PASIVO AUTOMÁTICO ***
            if (skillDef.tipo === 'Pasiva' && !p_copy.habilidadesPasivasEquipadas.some((h: HabilidadAprendida) => h.habilidadId === skill.id)) {
                p_copy.habilidadesPasivasEquipadas.push(newLearnedSkill);
            }
            
            const notificationDescription = cost > 0
                ? `Has aprendido: ${skill.nombre} (Coste: ${cost} PJ)`
                : `Has aprendido: ${skill.nombre}`;
            
            notify({ title: "Habilidad Aprendida", description: notificationDescription });
            
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleUpgradeSkill = useCallback((skillId: string, amount: number) => {
        updatePersonajeState(p => {
             if (p.clase === 'Novato') {
                notify({ variant: 'destructive', title: 'Maestría Intuitiva', description: 'Las habilidades de Novato mejoran con tu Nivel de Job, no con Puntos de Job.' });
                return p;
            }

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
             if (p.clase === 'Novato') {
                notify({ variant: 'destructive', title: 'Maestría Intuitiva', description: 'Las habilidades de Novato no se pueden degradar.' });
                return p;
            }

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
            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!skillDef) return p_copy;

            // Lógica de Olvido en Cascada
            const skillsToForget = new Set<string>();
            let currentId: string | undefined = skillId;
            while(currentId) {
                skillsToForget.add(currentId);
                const currentDef = ALL_SKILLS_MAP[currentId];
                currentId = currentDef?.evoluciones?.siguienteHabilidadId;
            }
            
            let totalRefund = 0;

            p_copy.habilidadesAprendidas.forEach((learned: HabilidadAprendida) => {
                if (skillsToForget.has(learned.habilidadId)) {
                    const def = ALL_SKILLS_MAP[learned.habilidadId];
                    if (def && learned.nivelMaestria > 1 && def.maestria.costeMejora) {
                        for(let i=0; i < learned.nivelMaestria - 1; i++) {
                            totalRefund += def.maestria.costeMejora[i] || 0;
                        }
                    }
                }
            });

            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((h: HabilidadAprendida) => !skillsToForget.has(h.habilidadId));
            
            // *** PURGA DE PASIVAS ***
            p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter((h: HabilidadAprendida) => !skillsToForget.has(h.habilidadId));

            if (p_copy.ultimateActivaEquipada && skillsToForget.has(p_copy.ultimateActivaEquipada.habilidadId)) {
                p_copy.ultimateActivaEquipada = null;
            }
            if (p_copy.ultimatePasivaEquipada && skillsToForget.has(p_copy.ultimatePasivaEquipada.habilidadId)) {
                p_copy.ultimatePasivaEquipada = null;
            }

            p_copy.job.puntosJob += totalRefund;
            
            notify({ title: "Habilidad Olvidada", description: `Has olvidado el linaje de ${skillDef.nombre} y recuperado ${totalRefund} PJ.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleEquipSkill = useCallback((skill: HabilidadAprendida, type: 'active' | 'passive') => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillDef = ALL_SKILLS_MAP[skill.habilidadId];
            if(!skillDef) return p_copy;

            if (type === 'active') {
                p_copy.ultimateActivaEquipada = skill;
                notify({title: "Ultimate Activa Equipada", description: skillDef.nombre});
            } else {
                p_copy.ultimatePasivaEquipada = skill;
                notify({title: "Ultimate Pasiva Equipada", description: skillDef.nombre});
            }

            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleUnequipSkill = useCallback((type: 'active' | 'passive') => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            if (type === 'active') {
                p_copy.ultimateActivaEquipada = null;
                notify({title: "Ultimate Activa Desequipada"});
            } else {
                p_copy.ultimatePasivaEquipada = null;
                notify({title: "Ultimate Pasiva Desequipada"});
            }
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleRefundAllPj = useCallback(() => {
        updatePersonajeState(p => {
            if (!p || p.clase === 'Novato') return p;
            
            let p_copy = JSON.parse(JSON.stringify(p));
            let totalRefund = 0;

            // Reembolso por mejora de pasivas
            p_copy.habilidadesAprendidas.forEach((h: HabilidadAprendida) => {
                const skillDef = ALL_SKILLS_MAP[h.habilidadId];
                if (skillDef && skillDef.tipo === 'Pasiva' && h.nivelMaestria > 1) {
                    for(let i = 0; i < h.nivelMaestria - 1; i++) {
                        totalRefund += skillDef.maestria.costeMejora[i] || 0;
                    }
                    h.nivelMaestria = 1;
                }
            });

             // Reembolso por compra de habilidades de tutor (coste fijo)
            const tutorSkillIds = ['skill-warrior-tireless-vigor', 'skill-warrior-second-wind'];
            tutorSkillIds.forEach(skillId => {
                if (p_copy.habilidadesAprendidas.some((h: HabilidadAprendida) => h.habilidadId === skillId)) {
                    totalRefund += 2; // Coste fijo de 2 PJ
                }
            });
            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((h: HabilidadAprendida) => !tutorSkillIds.includes(h.habilidadId));


            // Reembolso por aprender segundas opciones
             Object.values(ALL_SKILL_CHOICES[p.clase as keyof typeof ALL_SKILL_CHOICES] || {}).forEach(tierSkills => {
                const learnedInTier = tierSkills.filter(s => p_copy.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === s.id));
                if (learnedInTier.length > 1) {
                    const secondSkill = learnedInTier.find(s => s.tipo === 'Pasiva');
                    if (secondSkill) {
                         totalRefund += 1;
                         // No eliminamos la habilidad, solo devolvemos el punto.
                    }
                }
            });


            p_copy.job.puntosJob += totalRefund;

             p_copy.habilidadesPasivasEquipadas.forEach((h: HabilidadAprendida) => {
                const passiveInState = p_copy.habilidadesAprendidas.find((learned: HabilidadAprendida) => learned.habilidadId === h.habilidadId);
                if(passiveInState) h.nivelMaestria = passiveInState.nivelMaestria;
            });

            notify({ title: 'Amnesia de Talentos', description: `Has recuperado ${totalRefund} Puntos de Job.` });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);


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
        handleRefundAllPj,
    };
}
