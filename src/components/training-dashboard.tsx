/**
 * @fileOverview Orquestador de Simulación 3.0: Protocolo Maniquí.
 * Carga un Maniquí base y lo transforma al equipar un "Alma" (Códex de prueba).
 * La lógica está completamente aislada del mundo real.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA, CODEX_MAGO_PRUEBA } from '@/lib/data/test/codex_test';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';

import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { SkillAcademy } from './skill-academy.prueba';

import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/test/skills/novice_skills';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from '@/lib/data/test/skills/warrior_skills';
import { ALL_MAGE_TEST_SKILLS, MAGE_TEST_SKILL_CHOICES } from '@/lib/data/test/skills/mage_skills';
import { GameHub } from './game-hub';


// Mapa de Almas: Asocia un ID de Códex a los datos de una clase.
const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_SOUL,
    [CODEX_GUERRERO_PRUEBA.id]: WARRIOR_SOUL,
    [CODEX_MAGO_PRUEBA.id]: MAGE_SOUL,
};

// Mapa de Grimorios de Elecciones
const SKILL_CHOICE_MAP: Record<string, Record<number, Habilidad[]>> = {
    'novice': NOVICE_SKILL_CHOICES,
    'warrior': WARRIOR_SKILL_CHOICES,
    'mage': MAGE_TEST_SKILL_CHOICES,
};

// Mapa de Todos los Grimorios
const ALL_SKILLS_MAP: Record<string, Habilidad[]> = {
    'novice': ALL_NOVICE_SKILLS,
    'warrior': ALL_WARRIOR_SKILLS,
    'mage': ALL_MAGE_TEST_SKILLS,
};

export function TrainingDashboard({ view: initialView, activeZone }: { 
    view: 'class-builder' | 'skill-academy' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test',
    activeZone?: any;
}) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            // Carga el maniquí base al iniciar.
            setPersonaje(JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT)));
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
    
    const handleSoulPossession = useCallback((soulCodex: EquipmentItem) => {
        const soulData = SOUL_MAP[soulCodex.id];
        if (!soulData) {
            notify({ variant: 'destructive', title: "Alma Desconocida", description: "Este Códex no tiene un alma de prueba asociada." });
            return;
        }

        setPersonaje(currentMannequin => {
            if (!currentMannequin) return null;
            
            // Salva las builds guardadas antes de cambiar de clase
            const savedBuilds = currentMannequin.buildsGuardadas;

            const possessedMannequin = {
                ...JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT)),
                ...soulData,
                equipo: { ...MANNEQUIN_BLUEPRINT.equipo, codex: soulCodex },
                inventario: currentMannequin.inventario,
                nombre: `${soulData.clase} Maniquí`,
                apodo: currentMannequin.apodo,
                avatarUrl: soulData.avatarUrl || currentMannequin.avatarUrl,
                imageHint: soulData.imageHint || currentMannequin.imageHint,
                 // Restaura las builds guardadas
                buildsGuardadas: savedBuilds,
            };
            
            const { stats } = recalculateStats(possessedMannequin as Personaje);
            possessedMannequin.statsDerivadas = stats;

            notify({ title: `Posesión Completa`, description: `El Maniquí ahora está poseído por el alma de: ${soulData.clase}.` });
            return possessedMannequin as Personaje;
        });
    }, [notify]);
    
    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
        updatePersonajeState(p => {
            if (!p) return p;
            const skillChoices = SKILL_CHOICE_MAP[p.job.jobId];
            const choicesForLevel = skillChoices ? skillChoices[choiceLevel] : [];
            const hasLearnedFromThisChoice = p.habilidadesAprendidas.some(h => choicesForLevel?.find(c => c.id === h.habilidadId));

            if (skill.tipo !== 'Ultimate' && choicesForLevel && hasLearnedFromThisChoice) {
                notify({ variant: 'destructive', title: 'Elección Bloqueada', description: 'Ya has aprendido una habilidad de este nivel.' });
                return p;
            }

            const p_copy = { ...p, habilidadesAprendidas: [...p.habilidadesAprendidas, { habilidadId: skill.id, nivelMaestria: 1 }] };
            
            if(skill.tipo === 'Pasiva') {
                p_copy.habilidadesPasivasEquipadas = [...p_copy.habilidadesPasivasEquipadas, { habilidadId: skill.id, nivelMaestria: 1 }];
            }

            notify({ title: 'Habilidad Aprendida', description: `Has aprendido: ${skill.nombre}` });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);
    
    const handleUpgradeSkill = useCallback((skillId: string) => {
        updatePersonajeState(p => {
            if (!p) return p;
            const learnedSkill = p.habilidadesAprendidas.find(h => h.habilidadId === skillId);
            const skillInfo = ALL_SKILLS_MAP[p.job.jobId]?.find(s => s.id === skillId);
            if (!learnedSkill || !skillInfo) return p;
            
            const cost = skillInfo.maestria.costeMejora[learnedSkill.nivelMaestria - 1];
            if (p.job.puntosJob < cost) {
                notify({ variant: 'destructive', title: 'Puntos Insuficientes', description: 'No tienes suficientes Puntos de Job.' });
                return p;
            }

            const p_copy = { ...p, job: { ...p.job, puntosJob: p.job.puntosJob - cost }};
            const updatedSkills = p_copy.habilidadesAprendidas.map(h => h.habilidadId === skillId ? { ...h, nivelMaestria: h.nivelMaestria + 1 } : h);
            p_copy.habilidadesAprendidas = updatedSkills;
            
            if(skillInfo.tipo === 'Pasiva') {
                p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.map(h => h.habilidadId === skillId ? { ...h, nivelMaestria: h.nivelMaestria + 1 } : h);
            }
            
            const remainingPoints = p_copy.job.puntosJob;
            notify({ title: 'Habilidad Mejorada', description: `${skillInfo.nombre} ha subido de nivel. Te quedan ${remainingPoints} PJ.` });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleDowngradeSkill = useCallback((skillId: string) => {
        updatePersonajeState(p => {
             if (!p) return p;
            const learnedSkill = p.habilidadesAprendidas.find(h => h.habilidadId === skillId);
            const skillInfo = ALL_SKILLS_MAP[p.job.jobId]?.find(s => s.id === skillId);
            if (!learnedSkill || !skillInfo || learnedSkill.nivelMaestria <= 1) return p;

            const refund = skillInfo.maestria.costeMejora[learnedSkill.nivelMaestria - 2];
            const p_copy = { ...p, job: { ...p.job, puntosJob: p.job.puntosJob + refund } };
            const updatedSkills = p_copy.habilidadesAprendidas.map(h => h.habilidadId === skillId ? { ...h, nivelMaestria: h.nivelMaestria - 1 } : h);
            p_copy.habilidadesAprendidas = updatedSkills;
            
            if(skillInfo.tipo === 'Pasiva') {
                p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.map(h => h.habilidadId === skillId ? { ...h, nivelMaestria: h.nivelMaestria - 1 } : h);
            }
            
            const remainingPoints = p_copy.job.puntosJob;
            notify({ title: 'Mejora Revertida', description: `Has recuperado ${refund} PJ. Ahora tienes ${remainingPoints} PJ.` });
            return p_copy;
        })
    }, [updatePersonajeState, notify]);

    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {
        updatePersonajeState(p => {
            if (!p) return p;
            const learnedSkill = p.habilidadesAprendidas.find(h => h.habilidadId === skillId);
            const skillInfo = ALL_SKILLS_MAP[p.job.jobId]?.find(s => s.id === skillId);
            if (!learnedSkill || !skillInfo) return p;

            let refund = 0;
            for(let i=0; i < learnedSkill.nivelMaestria - 1; i++) {
                refund += skillInfo.maestria.costeMejora[i];
            }

            const p_copy = { ...p, job: { ...p.job, puntosJob: p.job.puntosJob + refund } };
            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter(h => h.habilidadId !== skillId);
            
            if (skillInfo.tipo === 'Pasiva') {
                p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter(h => h.habilidadId !== skillId);
            }
            
            const remainingPoints = p_copy.job.puntosJob;
            notify({ title: 'Habilidad Olvidada', description: `Has olvidado ${skillInfo.nombre} y recuperado ${refund} PJ. Ahora tienes ${remainingPoints} PJ.` });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleEquipSkill = useCallback((skillToEquip: HabilidadAprendida, slot: number) => {
        updatePersonajeState(p => {
            if (!p) return p;
            const p_copy = { ...p };
            p_copy.habilidadesEquipadas[slot] = skillToEquip;
            notify({ title: 'Habilidad Equipada' });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleUnequipSkill = useCallback((slot: number) => {
        updatePersonajeState(p => {
            if (!p) return p;
            const p_copy = { ...p };
            p_copy.habilidadesEquipadas[slot] = null;
            notify({ title: 'Ranura de Habilidad Vaciada' });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);

    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Invocando Maniquí de Simulación...</p>
            </div>
        );
    }
    
    const renderView = () => {
        switch (initialView) {
            case 'class-builder':
                 return <ClassBuilder 
                    personaje={personaje}
                    onEquipCodex={handleSoulPossession}
                    onAttributeIncrease={() => {}}
                    onResetAttributes={() => {}}
                    onSaveBuild={() => {}}
                    onLoadBuild={() => {}}
                 />;
            case 'skill-academy':
                return <SkillAcademy 
                    personaje={personaje} 
                    onClassChange={handleSoulPossession}
                    onLearnSkill={handleLearnSkill}
                    onUpgradeSkill={handleUpgradeSkill}
                    onForgetSkill={handleForgetSkill}
                    onDowngradeSkill={handleDowngradeSkill}
                    onEquipSkill={handleEquipSkill}
                    onUnequipSkill={handleUnequipSkill}
                />
            case 'hub':
                 return <GameHub onOpenGuide={() => {}} />;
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
