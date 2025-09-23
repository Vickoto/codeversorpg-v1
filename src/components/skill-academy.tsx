/**
 * @fileOverview La Academia de Habilidades (v2.0 - La Restauración).
 * Re-forjada desde cero para restaurar la lógica y la claridad visual,
 * mostrando el poder real, costes y sistema de maestría de cada habilidad.
 */
'use client';

import React from 'react';
import type { Personaje, Habilidad, HabilidadAprendida, RecalculatedStats } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { GraduationCap, Zap, Plus, Minus, Brain, BookX, Star, HelpCircle } from 'lucide-react';
import { ALL_SKILL_CHOICES, ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { attributeIcons } from '@/lib/icons';

type SkillCardProps = {
    skill: Habilidad;
    personaje: Personaje;
    learned: HabilidadAprendida | undefined;
    canLearn: boolean;
    hasLearnedFromTier: boolean;
    onLearn: (skill: Habilidad, level: string | number) => void;
    onUpgrade: (skillId: string, amount: number) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string, level: string | number) => void;
    calculateSkillDamage: (personaje: Personaje, habilidad: Habilidad, learnedInfo: HabilidadAprendida | undefined, totalAttributes: RecalculatedStats['totalAttributes']) => { min: number, max: number };
    totalAttributes: RecalculatedStats['totalAttributes'];
};

const SkillCardComponent = ({ skill, personaje, learned, canLearn, hasLearnedFromTier, onLearn, onUpgrade, onDowngrade, onForget, calculateSkillDamage, totalAttributes }: SkillCardProps) => {
    const isUltimate = skill.tipo === 'Ultimate';
    const isPassive = skill.tipo === 'Pasiva';
    const maxLevel = skill.maestria.efectosPorNivel.valor?.length || 1;
    const currentMasteryLevel = learned ? learned.nivelMaestria : 0;
    const { min, max } = calculateSkillDamage(personaje, skill, learned, totalAttributes);
    
    let learnCost = 0;
    if (hasLearnedFromTier) {
        const levelNum = typeof skill.nivelRequerido === 'string' ? parseInt(skill.nivelRequerido, 10) : skill.nivelRequerido;
        if ((levelNum === 5 && personaje.clase === 'Novato') || (levelNum === 10 && personaje.clase !== 'Novato') || (levelNum === 20 && personaje.clase !== 'Novato')) {
            if (personaje.clase === 'Novato') learnCost = 5;
            else if (levelNum === 10) learnCost = 10;
            else learnCost = 20;
        } else {
            learnCost = 1;
        }
    }
    
    const upgradeCost = learned ? skill.maestria.costeMejora[currentMasteryLevel - 1] : 0;

    return (
        <Card className={`bg-background/50 flex flex-col ${!learned && !canLearn ? 'opacity-50' : ''}`}>
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{skill.nombre}</CardTitle>
                    <Badge variant={isUltimate ? 'destructive' : isPassive ? 'secondary' : 'default'}>{skill.tipo}</Badge>
                </div>
                <CardDescription className="text-xs">
                    Requiere Nivel de Job: {skill.nivelRequerido}
                </CardDescription>
            </CardHeader>
            <CardContent className="text-sm flex-grow space-y-3">
                <p className="min-h-[40px]">{skill.descripcion}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                    {skill.escalaCon?.map((s, i) => (
                        <TooltipProvider key={i}>
                            <Tooltip>
                                <TooltipTrigger>
                                    <Badge variant="outline" className="flex items-center gap-1">
                                        {attributeIcons[s.atributo as keyof typeof attributeIcons]} {s.modificador}x
                                    </Badge>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Escala con {s.atributo}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    ))}
                </div>
                {!isPassive && (
                    <div className="flex justify-between text-xs font-mono border-t pt-2">
                        <span>Poder Actual:</span>
                        <span className="font-bold">{min}-{max}</span>
                    </div>
                )}
                 <div className="flex justify-between text-xs font-mono">
                    <span>Coste:</span>
                    <span className="font-bold">
                        {skill.costeMana ? `${skill.costeMana} Mana` : skill.costeEnergia ? `${skill.costeEnergia} Energía` : isUltimate ? `${skill.reutilizacionEnTurnos} Turnos` : 'N/A'}
                    </span>
                </div>
            </CardContent>
            <CardFooter className='flex flex-col gap-2 !p-3'>
                {learned ? (
                    <>
                        <div className="w-full space-y-1">
                            <p className="text-xs text-center text-muted-foreground">
                                Maestría: {currentMasteryLevel}/{maxLevel} (Coste Mejora: {upgradeCost || 'MAX'} PJ)
                            </p>
                            <div className="flex gap-2 w-full">
                                <Button size="sm" variant="outline" className="w-full" onClick={() => onDowngrade(skill.id)} disabled={currentMasteryLevel <= 1}>
                                    <Minus className="size-4" />
                                </Button>
                                <Button size="sm" className="w-full" onClick={() => onUpgrade(skill.id, 1)} disabled={currentMasteryLevel >= maxLevel || personaje.job.puntosJob < upgradeCost}>
                                    <Plus className="size-4" />
                                </Button>
                            </div>
                        </div>
                        <Button size="sm" variant="destructive" className="w-full" onClick={() => onForget(skill.id, skill.nivelRequerido)}>
                            <BookX className="mr-2" /> Olvidar
                        </Button>
                    </>
                ) : (
                    <Button size="sm" className="w-full" disabled={!canLearn || personaje.job.puntosJob < learnCost} onClick={() => onLearn(skill, skill.nivelRequerido)}>
                        <GraduationCap className="mr-2" /> Aprender ({learnCost} PJ)
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
};

export function SkillAcademy({ personaje, onLearnSkill, onUpgradeSkill, onDowngradeSkill, onForgetSkill, calculateSkillDamage, totalAttributes }: {
    personaje: Personaje;
    onLearnSkill: (skill: Habilidad, level: string | number) => void;
    onUpgradeSkill: (skillId: string, amount: number) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string, level: string | number) => void;
    calculateSkillDamage: (personaje: Personaje, habilidad: Habilidad, learnedInfo: HabilidadAprendida | undefined, totalAttributes: RecalculatedStats['totalAttributes']) => { min: number, max: number };
    totalAttributes: RecalculatedStats['totalAttributes'];
}) {
    const skillChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
    
    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-glow-primary flex items-center gap-2">
                    <Star /> Academia de Habilidades
                </CardTitle>
                <div className="flex justify-between items-center">
                    <CardDescription>
                        Aprende y mejora las habilidades de tu Maniquí.
                    </CardDescription>
                    <Badge variant="secondary">Puntos de Job: {personaje.job.puntosJob}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[45rem] pr-4">
                    <div className="space-y-6">
                        {Object.entries(skillChoices).map(([level, skills]) => {
                            const hasLearnedFromTier = skills.some(s => personaje.habilidadesAprendidas.some(learned => learned.habilidadId === s.id));
                            return (
                                <div key={level}>
                                    <h3 className="font-bold text-xl mb-3 text-primary flex items-center gap-2">
                                        <Zap /> Nivel de Job {level}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {skills.map(skill => (
                                            <SkillCardComponent
                                                key={skill.id}
                                                skill={skill}
                                                personaje={personaje}
                                                learned={personaje.habilidadesAprendidas.find(s => s.habilidadId === skill.id)}
                                                canLearn={personaje.job.nivelJob >= skill.nivelRequerido}
                                                hasLearnedFromTier={hasLearnedFromTier}
                                                onLearn={onLearnSkill}
                                                onUpgrade={onUpgradeSkill}
                                                onDowngrade={onDowngradeSkill}
                                                onForget={onForgetSkill}
                                                calculateSkillDamage={calculateSkillDamage}
                                                totalAttributes={totalAttributes}
                                            />
                                        ))}
                                    </div>
                                    <Separator className="mt-6 bg-white/10" />
                                </div>
                            )
                        })}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
