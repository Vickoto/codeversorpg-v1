

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen, Check } from 'lucide-react';
import { ALL_TEST_CODEX } from '@/lib/data/test/codex_test';
import { Button } from './ui/button';
import { useState, useCallback, useEffect } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida } from '@/lib/types';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';
import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA, CODEX_MAGO_PRUEBA, CODEX_SACERDOTE_PRUEBA, CODEX_GUARDABOSQUES_PRUEBA, CODEX_ASESINO_PRUEBA } from '@/lib/data/test/codex_test';
import { PlayerStatusCard } from './player-status-card';
import { recalculateStats } from '@/lib/stats';
import { useNotification } from '@/hooks/useNotification';
import { SkillAcademy } from './skill-academy';

import { ALL_NOVICE_SKILLS } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS } from '@/lib/data/skills/assassin';
import { Separator } from './ui/separator';

const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_SOUL,
    [CODEX_MAGO_PRUEBA.id]: MAGE_SOUL,
    [CODEX_GUERRERO_PRUEBA.id]: WARRIOR_SOUL,
    [CODEX_SACERDOTE_PRUEBA.id]: PRIEST_SOUL,
    [CODEX_GUARDABOSQUES_PRUEBA.id]: RANGER_SOUL,
    [CODEX_ASESINO_PRUEBA.id]: ASSASSIN_SOUL,
};

const ALL_SKILLS_MAP = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


export function BattleSimulation() {
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const { notify } = useNotification();
    
    const updateCharacter = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(p => p ? updater(JSON.parse(JSON.stringify(p))) : null);
    }, []);

    useEffect(() => {
        const baseMannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
        const soulToPossess = SOUL_MAP[CODEX_NOVATO_PRUEBA.id];
        
        let newCharacterBase: Partial<Personaje> = {
                ...soulToPossess,
                userId: baseMannequin.userId,
                nombre: baseMannequin.nombre,
                apodo: baseMannequin.apodo,
                inventario: baseMannequin.inventario,
                equipo: {
                    ...baseMannequin.equipo,
                    codex: CODEX_NOVATO_PRUEBA,
                },
                buildsGuardadas: {},
            };
        const { stats } = recalculateStats(newCharacterBase as Personaje);
        newCharacterBase.statsDerivadas = stats;
        newCharacterBase.statsDerivadas.hpActual = stats.hpMax;
        setPersonaje(newCharacterBase as Personaje);
    }, []);


    const handleSoulChange = useCallback((soulCodex: EquipmentItem) => {
        updateCharacter(p => {
            const soulToPossess = SOUL_MAP[soulCodex.id];
            if (!soulToPossess) return p;

            let newCharacterBase: Partial<Personaje> = {
                ...soulToPossess,
                userId: p.userId,
                nombre: p.nombre,
                apodo: p.apodo,
                inventario: p.inventario,
                equipo: {
                    ...p.equipo,
                    codex: soulCodex,
                },
                buildsGuardadas: p.buildsGuardadas,
            };
            
            const { stats } = recalculateStats(newCharacterBase as Personaje);
            newCharacterBase.statsDerivadas = stats;
            newCharacterBase.statsDerivadas.hpActual = stats.hpMax;

            notify({ title: `Alma Canalizada: ${newCharacterBase.clase}` });
            
            return newCharacterBase as Personaje;
        });

    }, [notify, updateCharacter]);

    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
        updateCharacter(p => {
            p.habilidadesAprendidas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            if (skill.tipo === 'Pasiva') p.habilidadesPasivasEquipadas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Habilidad Aprendida: ${skill.nombre}` });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleUpgradeSkill = useCallback((skillId: string) => {
        updateCharacter(p => {
            const skillInfo = ALL_SKILLS_MAP[skillId];
            const learnedSkill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillInfo || !learnedSkill) return p;

            const cost = skillInfo.maestria.costeMejora[learnedSkill.nivelMaestria - 1] ?? Infinity;
            const maxLevel = skillInfo.maestria.efectosPorNivel.valor?.length || 1;

            if (learnedSkill.nivelMaestria >= maxLevel || p.job.puntosJob < cost) return p;

            p.job.puntosJob -= cost;
            learnedSkill.nivelMaestria++;

            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Habilidad Mejorada: ${skillInfo.nombre} (Nv. ${learnedSkill.nivelMaestria})` });
            return p;
        });
    }, [updateCharacter, notify]);
    const handleDowngradeSkill = useCallback((skillId: string) => {
        updateCharacter(p => {
            const skillInfo = ALL_SKILLS_MAP[skillId];
            const learnedSkill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillInfo || !learnedSkill || learnedSkill.nivelMaestria <= 1) return p;

            const costToRefund = skillInfo.maestria.costeMejora[learnedSkill.nivelMaestria - 2];
            p.job.puntosJob += costToRefund;
            learnedSkill.nivelMaestria--;

            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Mejora Revertida: ${skillInfo.nombre}`, description: `Has recuperado ${costToRefund} PJ.` });
            return p;
        });
    }, [updateCharacter, notify]);
    
    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {
         updateCharacter(p => {
            const skillInfo = ALL_SKILLS_MAP[skillId];
            const learnedSkill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillInfo || !learnedSkill) return p;

            let pointsRefunded = 0;
            for(let i=0; i < learnedSkill.nivelMaestria -1; i++){
                pointsRefunded += skillInfo.maestria.costeMejora[i];
            }
            p.job.puntosJob += pointsRefunded;
            
            p.habilidadesAprendidas = p.habilidadesAprendidas.filter(s => s.habilidadId !== skillId);
            p.habilidadesPasivasEquipadas = p.habilidadesPasivasEquipadas.filter(s => s.habilidadId !== skillId);
            p.habilidadesEquipadas = p.habilidadesEquipadas.map(s => s?.habilidadId === skillId ? null : s);

            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Habilidad Olvidada: ${skillInfo.nombre}`, description: `Has recuperado ${pointsRefunded} PJ.` });
            return p;
         });
    }, [updateCharacter, notify]);
    const handleEquipSkill = useCallback((skillToEquip: HabilidadAprendida, slot: number) => {
        updateCharacter(p => {
            p.habilidadesEquipadas = p.habilidadesEquipadas.map(s => s?.habilidadId === skillToEquip.habilidadId ? null : s);
            p.habilidadesEquipadas[slot] = skillToEquip;
            const skillInfo = ALL_SKILLS_MAP[skillToEquip.habilidadId];
            notify({ title: `Habilidad Equipada: ${skillInfo.nombre}` });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleUnequipSkill = useCallback((slot: number) => {
        updateCharacter(p => {
            if (!p.habilidadesEquipadas[slot]) return p;
            const skillInfo = ALL_SKILLS_MAP[p.habilidadesEquipadas[slot]!.habilidadId];
            p.habilidadesEquipadas[slot] = null;
            notify({ title: `Habilidad Desequipada: ${skillInfo.nombre}` });
            return p;
        });
    }, [updateCharacter, notify]);


    if (!personaje) {
        return null; 
    }

    return (
        <div className="w-full max-w-7xl mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full">
                        <CardHeader className="text-center">
                            <CardTitle className="text-4xl font-bold text-glow-primary flex items-center justify-center gap-4">
                                <Swords className="size-10" />
                                Arena de Simulación de Combate
                            </CardTitle>
                            <CardDescription className="text-lg">
                                Un crisol para probar la sinergia entre almas y acero.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="h-96 flex items-center justify-between p-6 gap-6">
                            <div className="w-1/3">
                                <PlayerStatusCard personaje={personaje} />
                            </div>

                            <p className="text-muted-foreground text-4xl font-bold">VS</p>

                            <div className="w-1/3 h-full flex items-center justify-center border-2 border-dashed border-destructive/50 rounded-lg">
                                <p className="text-muted-foreground">Oponente...</p>
                            </div>

                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="text-primary" />
                                Santuario de Almas
                            </CardTitle>
                            <CardDescription>
                                Selecciona el alma que poseerá al Maniquí en esta simulación.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            {ALL_TEST_CODEX.map(codex => (
                                <Button
                                    key={codex.id}
                                    variant={personaje.equipo.codex?.id === codex.id ? 'default' : 'outline'}
                                    onClick={() => handleSoulChange(codex)}
                                    className="w-full justify-start text-left h-auto py-2"
                                >
                                    {personaje.equipo.codex?.id === codex.id && <Check className="mr-2" />}
                                    <div>
                                        <p className="font-bold">{codex.nombre.replace('(Prueba)', '').trim()}</p>
                                        <p className="text-xs text-muted-foreground">{codex.stats.info}</p>
                                    </div>
                                </Button>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
            <Separator />
             <SkillAcademy 
                personaje={personaje}
                onClassChange={handleSoulChange} 
                onLearnSkill={handleLearnSkill} 
                onUpgradeSkill={handleUpgradeSkill}
                onDowngradeSkill={handleDowngradeSkill}
                onForgetSkill={handleForgetSkill}
                onEquipSkill={handleEquipSkill}
                onUnequipSkill={handleUnequipSkill}
                onViewChange={() => {}} // No-op, ya estamos en la vista correcta
            />
        </div>
    );
}
