/**
 * @fileOverview Orquestador de Simulación 9.0: La Arena de Batalla.
 * Integra la nueva vista de la arena de combate avanzada.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_TEST_BLUEPRINT } from '@/lib/data/test/personajes/novice_test';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';
import { CODEX_NOVATO_PRUEBA, CODEX_MAGO_PRUEBA, CODEX_GUERRERO_PRUEBA, CODEX_SACERDOTE_PRUEBA, CODEX_GUARDABOSQUES_PRUEBA, CODEX_ASESINO_PRUEBA } from '@/lib/data/test/codex_test';
import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS, MAGE_SKILL_CHOICES } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS, PRIEST_SKILL_CHOICES } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS, RANGER_SKILL_CHOICES } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS, ASSASSIN_SKILL_CHOICES } from '@/lib/data/skills/assassin';


import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { SkillAcademy } from './skill-academy.prueba';
import { AdvancedBattleArena } from './advanced-battle-arena';

const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_TEST_BLUEPRINT,
    [CODEX_MAGO_PRUEBA.id]: MAGE_SOUL,
    [CODEX_GUERRERO_PRUEBA.id]: WARRIOR_SOUL,
    [CODEX_SACERDOTE_PRUEBA.id]: PRIEST_SOUL,
    [CODEX_GUARDABOSQUES_PRUEBA.id]: RANGER_SOUL,
    [CODEX_ASESINO_PRUEBA.id]: ASSASSIN_SOUL,
};


export function TrainingDashboard({ view: initialView, activeZone }: { 
    view: 'class-builder' | 'skill-academy' | 'advanced-battle' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test',
    activeZone?: any;
}) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeEnemy, setActiveEnemy] = useState<Enemy | null>(null);

    useEffect(() => {
        if (user) {
            setPersonaje(JSON.parse(JSON.stringify(NOVICE_TEST_BLUEPRINT)));
            setIsLoading(false);
        }
    }, [user]);
    
    const handleSoulPossession = useCallback((soulCodex: EquipmentItem) => {
        const soulToPossess = SOUL_MAP[soulCodex.id];

        if (!soulToPossess) {
             notify({ variant: 'destructive', title: "Alma Desconocida", description: "El alma de esta clase aún no ha sido forjada en la simulación." });
             return;
        }

        setPersonaje(p => {
            if (!p) return null;
            const newCharacterBase = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
            
            // Preservar builds guardadas
            const buildsGuardadas = p.buildsGuardadas;

            const possessedCharacter = { ...newCharacterBase, ...soulToPossess, equipo: { ...newCharacterBase.equipo, ...soulToPossess.equipo }, buildsGuardadas };
            
            const { stats } = recalculateStats(possessedCharacter as Personaje);
            possessedCharacter.statsDerivadas = stats;
            
            notify({ title: `Alma Canalizada: ${possessedCharacter.clase}`, description: `El maniquí ahora resuena con el poder de un ${possessedCharacter.clase} de nivel ${possessedCharacter.nivel}.` });

            return possessedCharacter;
        });

    }, [notify]);
    
    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
        setPersonaje(p => {
            if (!p) return null;
            const p_copy = JSON.parse(JSON.stringify(p));

            p_copy.habilidadesAprendidas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            
            if (skill.tipo === 'Pasiva') {
                p_copy.habilidadesPasivasEquipadas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            }

            const { stats } = recalculateStats(p_copy);
            p_copy.statsDerivadas = stats;

            notify({ title: `Habilidad Aprendida: ${skill.nombre}` });
            return p_copy;
        });
    }, [notify]);
    
    const handleUpgradeSkill = useCallback((skillId: string) => {
        setPersonaje(p => {
            if (!p) return null;
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillToUpgrade = p_copy.habilidadesAprendidas.find((s: HabilidadAprendida) => s.habilidadId === skillId);
            const skillInfo = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].find(s => s.id === skillId);

            if (!skillToUpgrade || !skillInfo) return p;

            const isUltimate = skillInfo.tipo === 'Ultimate';
            const maxLevel = (isUltimate ? skillInfo.maestria.efectosPorNivel.valor?.length : skillInfo.maestria.efectosPorNivel.valor?.length) || 1;
            
            if (skillToUpgrade.nivelMaestria >= maxLevel) {
                 notify({ variant: 'destructive', title: 'Nivel Máximo Alcanzado' });
                 return p;
            }
            
            const currentLevel = skillToUpgrade.nivelMaestria;
            const cost = skillInfo.maestria.costeMejora[currentLevel - 1];

            if (p_copy.job.puntosJob < cost) {
                notify({ variant: 'destructive', title: 'Puntos de Job Insuficientes' });
                return p;
            }

            p_copy.job.puntosJob -= cost;
            skillToUpgrade.nivelMaestria += 1;
            
            if (skillInfo.tipo === 'Pasiva') {
                const passiveToUpdate = p_copy.habilidadesPasivasEquipadas.find((s: HabilidadAprendida) => s.habilidadId === skillId);
                if (passiveToUpdate) passiveToUpdate.nivelMaestria = skillToUpgrade.nivelMaestria;
            }

            const { stats } = recalculateStats(p_copy);
            p_copy.statsDerivadas = stats;
            
            notify({ title: `Habilidad Mejorada: ${skillInfo.nombre}`, description: `Ahora a Nivel de Maestría ${skillToUpgrade.nivelMaestria}.` });
            return p_copy;
        });
    }, [notify]);

    const handleDowngradeSkill = useCallback((skillId: string) => {
        setPersonaje(p => {
            if (!p) return null;
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillToDowngrade = p_copy.habilidadesAprendidas.find((s: HabilidadAprendida) => s.habilidadId === skillId);
            const skillInfo = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].find(s => s.id === skillId);

            if (!skillToDowngrade || !skillInfo || skillToDowngrade.nivelMaestria <= 1) return p;
            
            const prevLevel = skillToDowngrade.nivelMaestria - 1;
            const costToRefund = skillInfo.maestria.costeMejora[prevLevel - 1];

            p_copy.job.puntosJob += costToRefund;
            skillToDowngrade.nivelMaestria -= 1;

            if (skillInfo.tipo === 'Pasiva') {
                 const passiveToUpdate = p_copy.habilidadesPasivasEquipadas.find((s: HabilidadAprendida) => s.habilidadId === skillId);
                if (passiveToUpdate) passiveToUpdate.nivelMaestria = skillToDowngrade.nivelMaestria;
            }
            
            const { stats } = recalculateStats(p_copy);
            p_copy.statsDerivadas = stats;
            
            notify({ title: `Mejora Revertida: ${skillInfo.nombre}`, description: `Has recuperado ${costToRefund} PJ.` });
            return p_copy;
        });
    }, [notify]);

    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {
        setPersonaje(p => {
            if (!p) return null;
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillToForget = p_copy.habilidadesAprendidas.find((s: HabilidadAprendida) => s.habilidadId === skillId);
            const skillInfo = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].find(s => s.id === skillId);

            if (!skillToForget || !skillInfo) return p;

            let pointsToRefund = 0;
            for (let i = 0; i < skillToForget.nivelMaestria - 1; i++) {
                pointsToRefund += skillInfo.maestria.costeMejora[i];
            }
            p_copy.job.puntosJob += pointsToRefund;

            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((s: HabilidadAprendida) => s.habilidadId !== skillId);
            if (skillInfo.tipo === 'Pasiva') {
                 p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter((s: HabilidadAprendida) => s.habilidadId !== skillId);
            }
            
            const { stats } = recalculateStats(p_copy);
            p_copy.statsDerivadas = stats;

            notify({ title: `Habilidad Olvidada: ${skillInfo.nombre}`, description: `Has recuperado ${pointsToRefund} PJ.` });
            return p_copy;
        });
    }, [notify]);

    const handleEquipSkill = useCallback((skillToEquip: HabilidadAprendida, slot: number) => {
        setPersonaje(p => {
            if (!p) return null;
            const p_copy = JSON.parse(JSON.stringify(p));
            
            p_copy.habilidadesEquipadas = p_copy.habilidadesEquipadas.map((s: HabilidadAprendida | null) => s?.habilidadId === skillToEquip.habilidadId ? null : s);

            p_copy.habilidadesEquipadas[slot] = skillToEquip;

            const skillInfo = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].find(s => s.id === skillToEquip.habilidadId);
            notify({ title: `Habilidad Equipada: ${skillInfo?.nombre}` });
            return p_copy;
        });
    }, [notify]);

    const handleUnequipSkill = useCallback((slot: number) => {
        setPersonaje(p => {
            if (!p || !p.habilidadesEquipadas[slot]) return p;
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillInfo = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].find(s => s.id === p_copy.habilidadesEquipadas[slot].habilidadId);

            p_copy.habilidadesEquipadas[slot] = null;
            
            notify({ title: `Habilidad Desequipada: ${skillInfo?.nombre}` });
            return p_copy;
        });
    }, [notify]);

    const handleStartBattle = (enemy: Enemy) => {
        setActiveEnemy(enemy);
    };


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
            case 'advanced-battle':
                return <AdvancedBattleArena 
                            personaje={personaje} 
                            onStartBattle={handleStartBattle}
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
