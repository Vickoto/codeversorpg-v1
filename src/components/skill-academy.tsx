/**
 * @fileOverview La Academia de Habilidades (v3.0 - La Restauración de la Lógica).
 * Se ha refundido para mostrar correctamente los efectos de las pasivas y unificar el poder.
 */
'use client';

import React from 'react';
import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ALL_SKILL_CHOICES, ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { GraduationCap, Plus, Minus, Zap } from 'lucide-react';
import { attributeIcons } from '@/lib/icons';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const SkillCardComponent = ({
    skill,
    personaje,
    choiceLevel,
    onLearn,
    onUpgrade,
    onDowngrade,
    onForget,
    calculateSkillDamage,
    totalAttributes,
}: {
    skill: Habilidad;
    personaje: Personaje;
    choiceLevel: number | string;
    onLearn: (skill: Habilidad, level: number | string) => void;
    onUpgrade: (skillId: string, amount: number) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string, level: number | string) => void;
    calculateSkillDamage: (personaje: Personaje, habilidad: Habilidad, learnedInfo: HabilidadAprendida | undefined, totalAttributes: any) => number;
    totalAttributes: any;
}) => {
    const learned = personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id);
    const maestriaLevel = learned ? learned.nivelMaestria : 0;
    const maxLevel = skill.maestria.efectosPorNivel.valor?.length || 1;

    const power = skill.tipo !== 'Pasiva' ? calculateSkillDamage(personaje, skill, learned, totalAttributes) : 0;
    
    const isUltimate = skill.tipo === 'Ultimate';

    const getPassiveEffectDisplay = () => {
        if (skill.tipo !== 'Pasiva' || !learned) return null;

        const masterIndex = maestriaLevel - 1;
        let effectValue = skill.maestria.efectosPorNivel.valor?.[masterIndex];

        if (effectValue === undefined) return null;
        
        let label = "Efecto Actual";
        if (skill.nombre.includes('Mente Arcanista')) {
            label = "Maná Máx.";
            effectValue = `+${effectValue}`;
        }
        else if (skill.nombre.includes('Afinidad Elemental')) {
             label = "Bono Mágico";
             effectValue = `+${effectValue}%`;
        }
         else if (skill.escalaCon && skill.escalaCon.length > 0) {
            const attr = skill.escalaCon[0].atributo;
            label = `Bono ${attr.charAt(0).toUpperCase() + attr.slice(1)}`;
            effectValue = `+${effectValue}`;
        }

        return { label, value: effectValue };
    }
    
    const passiveEffect = getPassiveEffectDisplay();


    return (
        <Card className={`bg-background/40 flex flex-col h-full ${!learned ? 'border-dashed' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg">{skill.nombre}</CardTitle>
                        <CardDescription className="text-xs">{isUltimate ? `Ultimate (${skill.tipo})` : skill.tipo}</CardDescription>
                    </div>
                    {learned && (
                         <div className="flex items-center gap-2">
                            <Button size="icon" variant="outline" className="size-6" onClick={() => onDowngrade(skill.id)} disabled={maestriaLevel <= 1}><Minus className="size-4"/></Button>
                            <Badge variant="secondary">Nivel {maestriaLevel}/{maxLevel}</Badge>
                            <Button size="icon" variant="outline" className="size-6" onClick={() => onUpgrade(skill.id, 1)} disabled={maestriaLevel >= maxLevel}><Plus className="size-4"/></Button>
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent className="text-sm flex-grow space-y-3">
                <p className="text-muted-foreground">{skill.descripcion}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                     <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                        <span className="font-bold text-primary">{passiveEffect ? passiveEffect.label : "Poder Actual"}</span>
                        <span className="font-mono text-2xl font-bold text-white [text-shadow:0_0_8px_white]">
                            {passiveEffect ? passiveEffect.value : power}
                        </span>
                    </div>
                     <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                        <span className="font-bold text-primary">Coste / Cooldown</span>
                         <span className="font-mono text-lg">
                            {skill.costeMana ? `${skill.costeMana} Maná` : skill.costeEnergia ? `${skill.costeEnergia} Energía` : skill.reutilizacionEnTurnos ? `${skill.reutilizacionEnTurnos} Turnos` : 'N/A'}
                        </span>
                    </div>
                </div>
                 <div>
                    <span className="font-bold text-primary text-xs">Escala Con:</span>
                    <div className="flex gap-2 mt-1">
                        {skill.escalaCon?.map((escala, index) => (
                             <TooltipProvider key={index}>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <div className="p-2 rounded-md bg-secondary/30 cursor-help">
                                            {attributeIcons[escala.atributo as keyof typeof attributeIcons]}
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent>Modificador: x{escala.modificador}</TooltipContent>
                                </Tooltip>
                             </TooltipProvider>
                        ))}
                    </div>
                </div>
            </CardContent>
            <CardFooter className="p-3">
                 {learned ? (
                    <Button variant="destructive" className="w-full" onClick={() => onForget(skill.id, choiceLevel)}>Olvidar</Button>
                ) : (
                    <Button className="w-full" onClick={() => onLearn(skill, choiceLevel)}>Aprender</Button>
                )}
            </CardFooter>
        </Card>
    );
};

export function SkillAcademy({
    personaje,
    onLearnSkill,
    onUpgradeSkill,
    onDowngradeSkill,
    onForgetSkill,
    calculateSkillDamage,
    totalAttributes,
}: {
    personaje: Personaje;
    onLearnSkill: (skill: Habilidad, level: number | string) => void;
    onUpgradeSkill: (skillId: string, amount: number) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string, level: number | string) => void;
    calculateSkillDamage: any;
    totalAttributes: any;
}) {
    const classChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
    const choiceLevels = Object.keys(classChoices).map(Number).sort((a, b) => a - b);

    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-glow-primary flex items-center gap-2">
                    <GraduationCap /> Academia de Habilidades
                </CardTitle>
                <CardDescription className="flex justify-between items-center">
                    <span>Invierte Puntos de Job (PJ) para aprender y mejorar las habilidades de tu Maniquí.</span>
                    <Badge variant="default" className="text-lg">PJ: {personaje.job.puntosJob}</Badge>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[48rem] pr-4">
                    <Accordion type="multiple" defaultValue={['1']} className="w-full space-y-4">
                        {choiceLevels.map((level) => {
                             const skillsForLevel = classChoices[level] || [];
                             const isUltimateTier = skillsForLevel.some(s => s.tipo === 'Ultimate');

                             return (
                                <AccordionItem key={level} value={String(level)} className="bg-black/20 border-white/10 rounded-lg px-4">
                                     <AccordionTrigger className="text-lg font-semibold">
                                        Nivel de Job {level} {isUltimateTier && <Badge variant="destructive" className="ml-2">ULTIMATE</Badge>}
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {skillsForLevel.map(skill => (
                                                <SkillCardComponent
                                                    key={skill.id}
                                                    skill={skill}
                                                    personaje={personaje}
                                                    choiceLevel={level}
                                                    onLearn={onLearnSkill}
                                                    onUpgrade={onUpgradeSkill}
                                                    onDowngrade={onDowngradeSkill}
                                                    onForget={onForgetSkill}
                                                    calculateSkillDamage={calculateSkillDamage}
                                                    totalAttributes={totalAttributes}
                                                />
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                             )
                        })}
                    </Accordion>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
