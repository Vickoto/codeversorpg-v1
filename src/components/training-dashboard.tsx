/**
 * @fileOverview Este es el Orquestador de Simulación 2.0.
 * Carga "Planos" de personajes de prueba desde archivos dedicados para un aislamiento total.
 * Toda la lógica de la simulación se gestiona aquí.
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, EquipmentBonuses, Zone, AttributeBuildPreset, Habilidad, HabilidadAprendida } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { NOVICE_TEST_BLUEPRINT } from '@/lib/data/test/personajes/novice_test';
import { WARRIOR_TEST_BLUEPRINT } from '@/lib/data/test/personajes/warrior_test';
import { MAGE_TEST_BLUEPRINT } from '@/lib/data/test/personajes/mage_test';
import { CODEX_GUERRERO_PRUEBA, CODEX_MAGO_PRUEBA } from '@/lib/data/test/codex_test';
import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { SkillAcademy } from './skill-academy.prueba';
import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from '@/lib/data/skills/warrior';
import { ALL_MAGE_TEST_SKILLS, MAGE_TEST_SKILL_CHOICES } from '@/lib/data/test/skills/mage_skills';


// --- Lógica de Carga de Planos ---
const getBaseAttributesForClass = (className: string): Personaje['atributos'] => {
    switch (className.toLowerCase()) {
        case 'guerrero':
            return { fuerza: 15, agilidad: 7, destreza: 8, inteligencia: 3, vitalidad: 12, constitucion: 10, suerte: 5 };
        case 'mago':
            return { fuerza: 3, agilidad: 8, destreza: 10, inteligencia: 20, vitalidad: 8, constitucion: 6, suerte: 5 };
        case 'novato':
        default:
            return { fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5, vitalidad: 5, constitucion: 5, suerte: 5 };
    }
}

const getEmptyTrainingPersonaje = (): Personaje => {
    const noviceBlueprint = JSON.parse(JSON.stringify(NOVICE_TEST_BLUEPRINT));
    return noviceBlueprint;
}

export function TrainingDashboard({ view: initialView, activeZone }: { 
    view: 'class-builder' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test' | 'skill-academy', 
    activeZone?: Zone | null 
}) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            setPersonaje(getEmptyTrainingPersonaje());
            setIsLoading(false);
        }
    }, [user]);

    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje | null) => {
        setPersonaje(p => {
            if (!p) return null;
            const updated = updater(p);
            if (!updated) return p;
            const { stats } = recalculateStats(updated);
            return { ...updated, statsDerivadas: stats };
        });
    }, []);
    
     const handleClassChange = useCallback((newClassCodex: EquipmentItem) => {
        let newClassName: string;
        let newBlueprint: Personaje;

        switch (newClassCodex.id) {
            case CODEX_GUERRERO_PRUEBA.id:
                newClassName = 'Guerrero';
                newBlueprint = JSON.parse(JSON.stringify(WARRIOR_TEST_BLUEPRINT));
                break;
            case CODEX_MAGO_PRUEBA.id:
                newClassName = 'Mago';
                newBlueprint = JSON.parse(JSON.stringify(MAGE_TEST_BLUEPRINT));
                break;
            default:
                newClassName = 'Novato';
                newBlueprint = JSON.parse(JSON.stringify(NOVICE_TEST_BLUEPRINT));
                break;
        }

        // Transferencia de la memoria de builds
        setPersonaje(p => {
            if (!p) return newBlueprint; // Si no hay personaje anterior, carga el plano limpio
            newBlueprint.buildsGuardadas = p.buildsGuardadas; // Hereda la biblioteca de builds
            return newBlueprint;
        });

        notify({ title: `Clase Cambiada`, description: `Has cambiado al plano de ${newClassName}.` });
    }, [notify, setPersonaje]);

    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updatePersonajeState(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
            };
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
        });
    }, [updatePersonajeState]);

    const handleResetAttributes = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const baseAttributes = getBaseAttributesForClass(p.clase);
            const totalPointsFromLevels = p.nivel; 
            
            notify({ title: "Atributos Reseteados", description: "Tus puntos han sido devueltos." });

            return {
                ...p,
                atributos: baseAttributes,
                puntosDisponibles: totalPointsFromLevels,
            };
        });
    }, [notify, updatePersonajeState]);

    const handleSaveBuild = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} Build - ${new Date().toLocaleDateString()}`,
                puntos: p.atributos,
            };
            notify({ title: "Build Guardada", description: `Tu distribución de atributos para ${p.clase} ha sido guardada en la simulación.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    }, [notify, updatePersonajeState]);
    
    const handleLoadBuild = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }

            const basePoints = Object.values(getBaseAttributesForClass(p.clase)).reduce((a, b) => a + b, 0);
            const savedPoints = Object.values(savedBuild.puntos).reduce((a, b) => a + b, 0);
            const spentPoints = savedPoints - basePoints;
            const totalPointsFromLevels = p.nivel;
            
            notify({ title: "Build Cargada", description: `Tus atributos han sido reasignados desde la build guardada.` });

            const newState = { ...p, atributos: savedBuild.puntos, puntosDisponibles: totalPointsFromLevels - spentPoints };
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
        });
    }, [notify, updatePersonajeState]);

    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
        updatePersonajeState(p => {
            if (!p) return p;
            
            let SKILL_CHOICES: Record<number, Habilidad[]>;
            switch(p.clase) {
                case 'Guerrero': SKILL_CHOICES = WARRIOR_SKILL_CHOICES; break;
                case 'Mago': SKILL_CHOICES = MAGE_TEST_SKILL_CHOICES; break;
                default: SKILL_CHOICES = NOVICE_SKILL_CHOICES;
            }

            const choicesForLevel = SKILL_CHOICES[choiceLevel] || [];
            const hasLearnedFromChoice = choicesForLevel.some(c => p.habilidadesAprendidas.some(h => h.habilidadId === c.id));
            
            if (skill.tipo !== 'Ultimate' && hasLearnedFromChoice) {
                notify({ variant: 'destructive', title: 'Elección Bloqueada', description: 'Ya has aprendido una habilidad de esta elección. Debes olvidar la anterior para aprender una nueva.' });
                return p;
            }

            const newLearnedSkill: HabilidadAprendida = { habilidadId: skill.id, nivelMaestria: 1 };
            
            let newPassiveEquipped = [...p.habilidadesPasivasEquipadas];
            if(skill.tipo === 'Pasiva') {
                if(newPassiveEquipped.length < 10) {
                    newPassiveEquipped.push(newLearnedSkill);
                    notify({ title: 'Habilidad Pasiva Equipada', description: `Se ha equipado ${skill.nombre} automáticamente.` });
                } else {
                    notify({ variant: 'destructive', title: 'Ranuras Pasivas Llenas', description: 'No tienes espacio para más habilidades pasivas.' });
                }
            }

            notify({ title: 'Habilidad Aprendida', description: `Has aprendido: ${skill.nombre}.` });
            return { ...p, habilidadesAprendidas: [...p.habilidadesAprendidas, newLearnedSkill], habilidadesPasivasEquipadas: newPassiveEquipped };
        });
    }, [updatePersonajeState, notify]);

    const handleUpgradeSkill = useCallback((skillId: string) => {
        updatePersonajeState(p => {
            if (!p) return p;

            let ALL_SKILLS: Habilidad[];
            switch(p.clase) {
                case 'Guerrero': ALL_SKILLS = ALL_WARRIOR_SKILLS; break;
                case 'Mago': ALL_SKILLS = ALL_MAGE_TEST_SKILLS; break;
                default: ALL_SKILLS = ALL_NOVICE_SKILLS;
            }

            const skillInfo = ALL_SKILLS.find(s => s.id === skillId);
            const learnedSkill = p.habilidadesAprendidas.find(h => h.habilidadId === skillId);

            if (!skillInfo || !learnedSkill) return p;

            const cost = skillInfo.maestria.costeMejora[learnedSkill.nivelMaestria - 1];
            if (p.job.puntosJob < cost) {
                notify({ variant: 'destructive', title: 'Puntos Insuficientes', description: `Necesitas ${cost} PJ para mejorar esta habilidad.` });
                return p;
            }
            if (learnedSkill.nivelMaestria >= skillInfo.maestria.efectosPorNivel.valor!.length) {
                notify({ variant: 'destructive', title: 'Nivel Máximo', description: 'Esta habilidad ya ha alcanzado su máximo nivel de maestría.' });
                return p;
            }

            const newLearnedSkills = p.habilidadesAprendidas.map(h =>
                h.habilidadId === skillId ? { ...h, nivelMaestria: h.nivelMaestria + 1 } : h
            );
            notify({ title: 'Habilidad Mejorada', description: `${skillInfo.nombre} ahora es Nivel ${learnedSkill.nivelMaestria + 1}.` });
            return { ...p, job: { ...p.job, puntosJob: p.job.puntosJob - cost }, habilidadesAprendidas: newLearnedSkills };
        });
    }, [updatePersonajeState, notify]);
    
    const handleEquipSkill = useCallback((skillToEquip: HabilidadAprendida, slotIndex: number) => {
        updatePersonajeState(p => {
            if (!p) return null;

            let ALL_SKILLS: Habilidad[];
            switch(p.clase) {
                case 'Guerrero': ALL_SKILLS = ALL_WARRIOR_SKILLS; break;
                case 'Mago': ALL_SKILLS = ALL_MAGE_TEST_SKILLS; break;
                default: ALL_SKILLS = ALL_NOVICE_SKILLS;
            }
            const skillInfo = ALL_SKILLS.find(s => s.id === skillToEquip.habilidadId);
            if (!skillInfo || skillInfo.tipo === 'Pasiva') return p;

            let newEquipped = [...p.habilidadesEquipadas] as (HabilidadAprendida | null)[];

            if (newEquipped.some(s => s?.habilidadId === skillToEquip.habilidadId)) {
                notify({ variant: 'destructive', title: 'Habilidad ya equipada', description: 'No puedes equipar la misma habilidad dos veces.' });
                return p;
            }

            if (skillInfo.tipo === 'Ultimate') {
                newEquipped[4] = skillToEquip;
                notify({ title: 'Ultimate Equipado', description: `${skillInfo.nombre} listo para ser desatado.` });
            } else {
                newEquipped[slotIndex] = skillToEquip;
                notify({ title: 'Habilidad Equipada', description: `${skillInfo.nombre} equipada en la ranura ${slotIndex + 1}.` });
            }

            return { ...p, habilidadesEquipadas: newEquipped };
        });
    }, [updatePersonajeState, notify]);


    const handleUnequipSkill = useCallback((slotIndex: number) => {
        updatePersonajeState(p => {
            if (!p || !p.habilidadesEquipadas[slotIndex]) return p;

            let ALL_SKILLS: Habilidad[];
            switch(p.clase) {
                case 'Guerrero': ALL_SKILLS = ALL_WARRIOR_SKILLS; break;
                case 'Mago': ALL_SKILLS = ALL_MAGE_TEST_SKILLS; break;
                default: ALL_SKILLS = ALL_NOVICE_SKILLS;
            }
            
            const newEquipped = [...p.habilidadesEquipadas] as (HabilidadAprendida | null)[];
            const skillInfo = ALL_SKILLS.find(s => s.id === newEquipped[slotIndex]!.habilidadId);
            
            newEquipped[slotIndex] = null;

            notify({ title: 'Habilidad Desequipada', description: `${skillInfo?.nombre} ha sido desequipada.` });
            return { ...p, habilidadesEquipadas: newEquipped };
        });
    }, [updatePersonajeState, notify]);
    
    const handleForgetSkill = useCallback((skillIdToForget: string) => {
        updatePersonajeState(p => {
            if (!p) return null;
            
            const skillToForget = p.habilidadesAprendidas.find(h => h.habilidadId === skillIdToForget);
            if (!skillToForget) return p;

            let ALL_SKILLS: Habilidad[];
            switch(p.clase) {
                case 'Guerrero': ALL_SKILLS = ALL_WARRIOR_SKILLS; break;
                case 'Mago': ALL_SKILLS = ALL_MAGE_TEST_SKILLS; break;
                default: ALL_SKILLS = ALL_NOVICE_SKILLS;
            }
            const skillInfo = ALL_SKILLS.find(s => s.id === skillIdToForget);
            if (!skillInfo) return p;
            
            let pointsToRefund = 0;
            for (let i = 0; i < skillToForget.nivelMaestria - 1; i++) {
                pointsToRefund += skillInfo.maestria.costeMejora[i] || 0;
            }

            const newLearnedSkills = p.habilidadesAprendidas.filter(h => h.habilidadId !== skillIdToForget);
            const newEquippedSkills = p.habilidadesEquipadas.map(s => s?.habilidadId === skillIdToForget ? null : s) as (HabilidadAprendida | null)[];
            const newPassiveSkills = p.habilidadesPasivasEquipadas.filter(h => h.habilidadId !== skillIdToForget);

            notify({ title: 'Habilidad Olvidada', description: `Has olvidado ${skillInfo.nombre} y recuperado ${pointsToRefund} Puntos de Job.` });

            return {
                ...p,
                habilidadesAprendidas: newLearnedSkills,
                habilidadesEquipadas: newEquippedSkills,
                habilidadesPasivasEquipadas: newPassiveSkills,
                job: { ...p.job, puntosJob: p.job.puntosJob + pointsToRefund },
            };
        });
    }, [updatePersonajeState, notify]);

    const handleDowngradeSkill = useCallback((skillId: string) => {
        updatePersonajeState(p => {
            if (!p) return null;
            const skillToDowngrade = p.habilidadesAprendidas.find(h => h.habilidadId === skillId);
            if (!skillToDowngrade || skillToDowngrade.nivelMaestria <= 1) return p;

            let ALL_SKILLS: Habilidad[];
            switch(p.clase) {
                case 'Guerrero': ALL_SKILLS = ALL_WARRIOR_SKILLS; break;
                case 'Mago': ALL_SKILLS = ALL_MAGE_TEST_SKILLS; break;
                default: ALL_SKILLS = ALL_NOVICE_SKILLS;
            }
            const skillInfo = ALL_SKILLS.find(s => s.id === skillId);
            if (!skillInfo) return p;
            
            const pointsToRefund = skillInfo.maestria.costeMejora[skillToDowngrade.nivelMaestria - 2];
            
            const newLearnedSkills = p.habilidadesAprendidas.map(h => 
                h.habilidadId === skillId ? { ...h, nivelMaestria: h.nivelMaestria - 1 } : h
            );
            
            notify({ title: 'Mejora Revertida', description: `${skillInfo.nombre} ha vuelto al Nivel ${skillToDowngrade.nivelMaestria - 1}.` });

            return {
                ...p,
                habilidadesAprendidas: newLearnedSkills,
                job: { ...p.job, puntosJob: p.job.puntosJob + pointsToRefund },
            };
        });
    }, [updatePersonajeState, notify]);


    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Cargando Universo de Simulación...</p>
            </div>
        );
    }
    
    const renderView = () => {
        switch (initialView) {
            case 'class-builder':
                 return <ClassBuilder 
                    personaje={personaje}
                    onEquipCodex={handleClassChange}
                    onAttributeIncrease={handleAttributeIncrease}
                    onResetAttributes={handleResetAttributes}
                    onSaveBuild={handleSaveBuild}
                    onLoadBuild={handleLoadBuild}
                 />;
            case 'skill-academy':
                return <SkillAcademy 
                    personaje={personaje} 
                    onClassChange={handleClassChange}
                    onLearnSkill={handleLearnSkill}
                    onUpgradeSkill={handleUpgradeSkill}
                    onEquipSkill={handleEquipSkill}
                    onForgetSkill={handleForgetSkill}
                    onDowngradeSkill={handleDowngradeSkill}
                    onUnequipSkill={handleUnequipSkill}
                />
            default:
                return (
                    <div className="text-center">
                        <h1 className="text-2xl font-bold">Vista de Simulación: '{initialView}'</h1>
                        <p className="text-muted-foreground">Esta vista aún no ha sido reconstruida bajo el nuevo protocolo.</p>
                    </div>
                );
        }
    }

    return (
        <>
            <Header personaje={personaje} onNameChange={()=>{}} onApodoChange={()=>{}} onAvatarChange={()=>{}} onBannerChange={()=>{}} isTrainingMode={true} />
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
                {renderView()}
            </main>
        </>
    );
}
