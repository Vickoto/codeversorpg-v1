/**
 * @fileOverview La Academia de Habilidades.
 * Este es un componente de prueba ('.prueba.tsx') para el desarrollo aislado
 * del sistema de aprendizaje y mejora de habilidades.
 */

'use client';

import React, { useState } from 'react';
import type { Personaje, Habilidad, EquipmentItem, HabilidadAprendida } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlayerStatusCard } from './player-status-card';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { BookOpen, CheckCircle, Diamond, PlusCircle, Sparkles, Star, Swords, Zap } from 'lucide-react';
import { Separator } from './ui/separator';

import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from '@/lib/data/skills/warrior';

// --- Sub-componentes ---

const CodexSelector = ({ personaje, onClassChange }: { personaje: Personaje; onClassChange: (codex: EquipmentItem) => void; }) => {
    const allPlayerCodex = Array.from(new Map([
        ...personaje.inventario.equipamiento.filter(i => i.type === 'codex'),
        ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])
    ].map(item => [item.id, item])).values());

    return (
        <Card className="bg-secondary/30">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookOpen />Santuario de Almas</CardTitle>
                <CardDescription>Cambia de clase para ver sus habilidades.</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
                {allPlayerCodex.map(codex => (
                    <Button 
                        key={codex.id} 
                        variant={personaje.equipo.codex?.id === codex.id ? 'default' : 'outline'}
                        onClick={() => onClassChange(codex)}
                        className="flex-1"
                    >
                        {codex.nombre.replace('(Prueba)', '').trim()}
                    </Button>
                ))}
            </CardContent>
        </Card>
    );
};

const EquippedSkills = ({ personaje, onUnequip }: { personaje: Personaje; onUnequip: (slot: keyof Personaje['habilidadesEquipadas']) => void; }) => {
    const getSkillById = (id: string) => {
        const allSkills = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS];
        return allSkills.find(s => s.id === id);
    };

    const slots = [
        { key: 'slot1', level: 1 }, { key: 'slot2', level: 5 }, { key: 'slot3', level: 10 },
        { key: 'slot4', level: 15 }, { key: 'ultimate', level: 10 }
    ] as const;

    return (
        <Card className="bg-secondary/30 h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Swords />Habilidades Equipadas</CardTitle>
                <CardDescription>Tu arsenal para el combate.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                {slots.map(({ key, level }) => {
                    const habilidadAprendida = personaje.habilidadesEquipadas[key];
                    const habilidad = habilidadAprendida ? getSkillById(habilidadAprendida.habilidadId) : null;
                    const isLocked = personaje.job.nivelJob < level;

                    if (isLocked) {
                        return (
                             <div key={key} className="p-3 rounded-md bg-background/30 text-center text-muted-foreground">
                                Se desbloquea en el Nivel de Job {level}
                            </div>
                        )
                    }

                    return (
                        <div key={key} className="p-2 rounded-md bg-background/50 flex justify-between items-center min-h-[50px]">
                           {habilidad ? (
                                <div className='flex-grow'>
                                    <p className='font-bold'>{habilidad.nombre}</p>
                                    <p className='text-xs text-muted-foreground'>Nivel de Maestría {habilidadAprendida?.nivelMaestria}</p>
                                </div>
                           ) : (
                                <p className='text-muted-foreground'>Ranura vacía</p>
                           )}
                           {habilidad && <Button size="sm" variant="ghost" onClick={() => onUnequip(key)}>Desequipar</Button>}
                        </div>
                    )
                })}
            </CardContent>
        </Card>
    )
}

const Spellbook = ({ personaje, onLearn, onUpgrade, onEquip }: { 
    personaje: Personaje; 
    onLearn: (skill: Habilidad, choiceLevel: number) => void;
    onUpgrade: (skillId: string) => void;
    onEquip: (skill: HabilidadAprendida) => void;
}) => {
    const isNovice = personaje.clase === 'Novato';
    const SKILL_CHOICES = isNovice ? NOVICE_SKILL_CHOICES : WARRIOR_SKILL_CHOICES;
    const ALL_SKILLS_FOR_CLASS = isNovice ? ALL_NOVICE_SKILLS : ALL_WARRIOR_SKILLS;

    const learnedSkillIds = new Set(personaje.habilidadesAprendidas.map(h => h.habilidadId));

    return (
        <Card className="bg-secondary/30 h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Zap />Libro de Hechizos</CardTitle>
                 <CardDescription className='flex justify-between'>
                    <span>Aprende y mejora tus habilidades.</span>
                     <span className="font-bold text-primary">Puntos de Job (PJ): {personaje.job.puntosJob}</span>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[450px] pr-4">
                    {Object.entries(SKILL_CHOICES).map(([level, choices]) => {
                         const choiceLevel = parseInt(level, 10);
                         if (personaje.job.nivelJob < choiceLevel) return null;

                         const learnedSkillFromChoice = choices.find(c => learnedSkillIds.has(c.id));
                        
                        return(
                            <div key={level} className="mb-6">
                                 <h4 className="text-lg font-semibold mb-2 border-b border-primary/20 pb-1">Elección de Nivel de Job {level}</h4>
                                <div className="grid grid-cols-2 gap-4">
                                     {choices.map(skill => {
                                        const isLearned = learnedSkillIds.has(skill.id);
                                        const canAfford = personaje.job.puntosJob > 0; // Simplificado
                                        const learnedInfo = personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id);
                                        const isMaxLevel = learnedInfo && learnedInfo.nivelMaestria >= skill.maestria.efectosPorNivel.valor!.length;

                                        return (
                                             <Card key={skill.id} className="bg-background/40">
                                                <CardHeader>
                                                    <CardTitle className="text-base">{skill.nombre}</CardTitle>
                                                     <CardDescription className="text-xs h-10">{skill.descripcion}</CardDescription>
                                                </CardHeader>
                                                <CardFooter className="flex-col items-stretch gap-2">
                                                    {isLearned ? (
                                                        <>
                                                           <Button onClick={() => onEquip(learnedInfo!)} size="sm">Equipar</Button>
                                                           <Button onClick={() => onUpgrade(skill.id)} size="sm" variant="outline" disabled={!canAfford || isMaxLevel}>
                                                                <PlusCircle className='mr-2'/>
                                                                {isMaxLevel ? 'Max' : `Mejorar (Coste: ${skill.maestria.costeMejora[learnedInfo!.nivelMaestria -1]} PJ)`}
                                                            </Button>
                                                        </>
                                                    ) : (
                                                         <Button onClick={() => onLearn(skill, choiceLevel)} disabled={!!learnedSkillFromChoice} size="sm">
                                                            Aprender
                                                        </Button>
                                                    )}
                                                </CardFooter>
                                            </Card>
                                        )
                                     })}
                                </div>
                            </div>
                        )
                    })}
                     <Separator className="my-6" />
                    {/* Habilidades Ultimate */}
                    <h4 className="text-lg font-semibold mb-2 border-b border-primary/20 pb-1">Habilidades Ultimate</h4>
                    {ALL_SKILLS_FOR_CLASS.filter(s => s.tipo === 'Ultimate').map(skill => {
                         const learnedInfo = personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id);
                         const isLearned = !!learnedInfo;
                         const canLearn = personaje.job.nivelJob >= skill.nivelRequerido;
                         const isMaxLevel = learnedInfo && learnedInfo.nivelMaestria >= skill.maestria.efectosPorNivel.valor!.length;

                        return(
                             <Card key={skill.id} className="bg-background/40">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2"><Diamond className="text-yellow-400"/>{skill.nombre}</CardTitle>
                                    <CardDescription className="text-xs h-10">{skill.descripcion}</CardDescription>
                                </CardHeader>
                                <CardFooter className="flex-col items-stretch gap-2">
                                     {isLearned ? (
                                         <>
                                            <Button onClick={() => onEquip(learnedInfo!)} size="sm">Equipar</Button>
                                            <Button onClick={() => onUpgrade(skill.id)} size="sm" variant="outline" disabled={isMaxLevel}>
                                                <PlusCircle className='mr-2'/>
                                                {isMaxLevel ? 'Max' : `Mejorar (Coste: ${skill.maestria.costeMejora[learnedInfo!.nivelMaestria - 1]} PJ)`}
                                            </Button>
                                         </>
                                     ) : (
                                         <Button onClick={() => onLearn(skill, skill.nivelRequerido)} disabled={!canLearn} size="sm">
                                             {canLearn ? 'Aprender' : `Requiere Job Lv. ${skill.nivelRequerido}`}
                                         </Button>
                                     )}
                                </CardFooter>
                            </Card>
                        )
                    })}
                </ScrollArea>
            </CardContent>
        </Card>
    );
};


export function SkillAcademy({ personaje, onClassChange, onLearnSkill, onUpgradeSkill, onEquipSkill, onUnequipSkill }: { 
    personaje: Personaje; 
    onClassChange: (codex: EquipmentItem) => void; 
    onLearnSkill: (skill: Habilidad, choiceLevel: number) => void;
    onUpgradeSkill: (skillId: string) => void;
    onEquipSkill: (skill: HabilidadAprendida) => void;
    onUnequipSkill: (slot: keyof Personaje['habilidadesEquipadas']) => void;
}) {
    
    return (
        <div className="w-full max-w-7xl mx-auto">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                 <CardHeader>
                    <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><Star /> Academia de Habilidades (Simulación)</CardTitle>
                    <CardDescription>Diseña el futuro de tu héroe. Aprende, mejora y equipa habilidades para definir tu estilo de combate.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                        <PlayerStatusCard personaje={personaje} />
                        <CodexSelector personaje={personaje} onClassChange={onClassChange} />
                        <EquippedSkills personaje={personaje} onUnequip={onUnequipSkill} />
                    </div>
                     <div className="lg:col-span-2">
                        <Spellbook 
                            personaje={personaje} 
                            onLearn={onLearnSkill} 
                            onUpgrade={onUpgradeSkill} 
                            onEquip={onEquipSkill} 
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
