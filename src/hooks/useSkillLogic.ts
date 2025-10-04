/**
 * @fileOverview Papiro de Lógica de Habilidades (Simulación).
 * Este hook encapsula toda la lógica de aprendizaje, mejora y equipamiento de habilidades.
 * v301.0: Se implementa la sincronización de maestría para las pasivas equipadas.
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
    
    const checkForEvolution = useCallback((skillId: string, newState: Personaje) => {
        const learnedSkill = newState.habilidadesAprendidas.find(h => h.habilidadId === skillId);
        const skillDef = ALL_SKILLS_MAP[skillId];

        if (!learnedSkill || !skillDef || !skillDef.evoluciones) return newState;

        if (learnedSkill.nivelMaestria >= skillDef.evoluciones.nivelMaestriaRequerido) {
            const nextSkillId = skillDef.evoluciones.siguienteHabilidadId;
            const nextSkillDef = ALL_SKILLS_MAP[nextSkillId];
            
            const alreadyHasEvolution = newState.habilidadesAprendidas.some(h => h.habilidadId === nextSkillId);

            if (nextSkillDef && !alreadyHasEvolution) {
                newState.habilidadesAprendidas.push({
                    habilidadId: nextSkillId,
                    nivelMaestria: 1,
                    xpMaestria: 0,
                    xpProximoNivelMaestria: 100,
                });
                
                notify({ title: "¡Evolución Desbloqueada!", description: `${skillDef.nombre} ha abierto el camino a ${nextSkillDef.nombre}.` });
            }
        }
        return newState;
    }, [notify]);


    const handleUpgradeSkill = useCallback((skillId: string) => {
        updatePersonajeState(p => {
             if (p.clase === 'Novato') {
                notify({ variant: 'destructive', title: 'Maestría Intuitiva', description: 'Las habilidades de Novato mejoran con tu Nivel de Job, no con Puntos de Job.' });
                return p;
            }

            let p_copy = JSON.parse(JSON.stringify(p));
            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];

            if (!learnedSkill || !skillDef) return p_copy;
            
            const maxLevel = (skillDef.maestria.costeMejora?.length || 0) + 1;
            
            if (learnedSkill.nivelMaestria >= maxLevel) {
                 notify({ variant: 'destructive', title: 'Nivel Máximo', description: `${skillDef.nombre} ya ha alcanzado su máximo potencial.` });
                 return p_copy;
            };

            const cost = skillDef.maestria.costeMejora[learnedSkill.nivelMaestria - 1];

            if (p_copy.job.puntosJob < cost) {
                notify({ variant: 'destructive', title: 'Puntos de Job Insuficientes', description: `Necesitas ${cost} PJ.` });
                return p_copy;
            }
            
            p_copy.job.puntosJob -= cost;
            learnedSkill.nivelMaestria++;

            // --- RITUAL DE SINCRONIZACIÓN ---
            const passiveEquipped = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            if (passiveEquipped) {
                passiveEquipped.nivelMaestria = learnedSkill.nivelMaestria;
            }
            // --- FIN DEL RITUAL ---

            notify({ title: "Habilidad Mejorada", description: `${skillDef.nombre} ahora es Nivel ${learnedSkill.nivelMaestria}.` });

            p_copy = checkForEvolution(skillId, p_copy);
            
            return p_copy;
        });
    }, [updatePersonajeState, notify, checkForEvolution]);


    const handleDowngradeSkill = useCallback((skillId: string) => {
        updatePersonajeState(p => {
             if (p.clase === 'Novato') {
                notify({ variant: 'destructive', title: 'Maestría Intuitiva', description: 'Las habilidades de Novato no se pueden degradar.' });
                return p;
            }

            const p_copy = JSON.parse(JSON.stringify(p));
            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!learnedSkill || !skillDef || learnedSkill.nivelMaestria <= 1) return p_copy;

            const refundCost = skillDef.maestria.costeMejora[learnedSkill.nivelMaestria - 2];
            
            learnedSkill.nivelMaestria--;
            p_copy.job.puntosJob += refundCost;
            
             // --- RITUAL DE SINCRONIZACIÓN ---
            const passiveEquipped = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            if (passiveEquipped) {
                passiveEquipped.nivelMaestria = learnedSkill.nivelMaestria;
            }
            // --- FIN DEL RITUAL ---
            
            notify({ title: "Habilidad Degradada", description: `Has recuperado ${refundCost} PJ de ${skillDef.nombre}.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleMasteryUpgrade = useCallback((skillId: string) => {}, []);
    const handleMasteryDowngrade = useCallback((skillId: string) => {}, []);

    const handleLearnSkill = useCallback((skill: Habilidad) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillDef = ALL_SKILLS_MAP[skill.id];
            if (!skillDef) return p_copy;
            
            if (p_copy.job.nivelJob < skillDef.nivelRequerido) {
                notify({ variant: 'destructive', title: 'Nivel de Job Insuficiente', description: `Necesitas ser Nivel de Job ${skillDef.nivelRequerido}.` });
                return p_copy;
            }
            
            const newLearnedSkill: HabilidadAprendida = {
                habilidadId: skill.id,
                nivelMaestria: p.clase === 'Novato' ? Math.min(p_copy.job.nivelJob, 5) : 1,
                xpMaestria: 0,
                xpProximoNivelMaestria: 100,
            };
            
            p_copy.habilidadesAprendidas.push(newLearnedSkill);

            if (skillDef.tipo === 'Pasiva' && !p_copy.habilidadesPasivasEquipadas.some((h: HabilidadAprendida) => h.habilidadId === skill.id)) {
                p_copy.habilidadesPasivasEquipadas.push(newLearnedSkill);
            }
            
            notify({ title: "Habilidad Aprendida", description: `Has aprendido: ${skill.nombre}` });
            
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    
    const handleForgetSkill = useCallback((skillId: string) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!skillDef) return p_copy;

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
            if (!p) return null;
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
            if (!p) return null;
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

            p_copy.habilidadesAprendidas.forEach((h: HabilidadAprendida) => {
                const skillDef = ALL_SKILLS_MAP[h.habilidadId];
                if (skillDef && h.nivelMaestria > 1 && skillDef.maestria.costeMejora) {
                    for(let i = 0; i < h.nivelMaestria - 1; i++) {
                        totalRefund += skillDef.maestria.costeMejora[i] || 0;
                    }
                    h.nivelMaestria = 1;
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
