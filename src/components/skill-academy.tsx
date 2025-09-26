/**
 * @fileOverview La Academia de Habilidades (v36.0 - El Reloj de Hielo).
 * Se ha forjado la lógica para que la duración del debuff sea visible
 * en la tarjeta de la habilidad.
 */
'use client';

import React, { useMemo, useState } from 'react';
import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ALL_SKILL_CHOICES, ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { GraduationCap, Plus, Minus, Zap, Lock, Flame, HelpCircle, Wind, ShieldAlert, Sparkles as SparklesIcon, ChevronDown, ChevronRight, Snowflake, Clock } from 'lucide-react';
import { attributeIcons } from '@/lib/icons';
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';
import { Progress } from './ui/progress';

const SkillCardComponent = ({
    skill,
    personaje,
    choiceLevel,
    onLearn,
    onUpgrade,
    onDowngrade,
    onForget,
    onMasteryUpgrade,
    onMasteryDowngrade,
    totalAttributes,
}: {
    skill: Habilidad;
    personaje: Personaje;
    choiceLevel: number | string;
    onLearn: (skill: Habilidad, level: number | string) => void;
    onUpgrade: (skillId: string, amount: number) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string, level: number | string) => void;
    onMasteryUpgrade: (skillId: string) => void;
    onMasteryDowngrade: (skillId: string) => void;
    totalAttributes: any;
}) => {
    const learned = personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id);
    const maestriaLevel = learned ? learned.nivelMaestria : 0;
    const maxMasteryLevel = skill.maestria.efectosPorNivel.valor?.length || 1;
    const isUltimate = skill.tipo === 'Ultimate';
    const isPassive = skill.tipo === 'Pasiva';

    const dotHocDisplayPowers = useMemo(() => {
        if (!skill.efectosSecundarios || skill.efectosSecundarios.length === 0) return null;
        return calculateDotHocPower(personaje, skill);
    }, [personaje, skill]);

    const power = useMemo(() => {
        if (skill.tipo === 'Pasiva') return null;
        return calculateSkillDamage(personaje, skill, learned, totalAttributes);
    }, [personaje, skill, learned, totalAttributes]);
    
    const passiveEffect = useMemo(() => {
        if (skill.tipo !== 'Pasiva') return null;
        
        if (skill.id === 'skill-mage-fire-passive-1') {
            return {
                label: 'Daño por Quemadura',
                value: personaje.statsDerivadas.dañoQuemaduraPorTurno
            };
        }

        const masterIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let effectValue: string | number | undefined;

        if (maestriaLevel === 0) {
             effectValue = skill.maestria.efectosPorNivel.valor?.[0];
        } else {
             effectValue = skill.maestria.efectosPorNivel.valor?.[masterIndex];
        }

        if (effectValue === undefined) return null;
        
        let label = "Efecto";
        if (skill.escalaCon && skill.escalaCon.length > 0) {
            const attr = skill.escalaCon[0].atributo;
            label = `Bono ${attr.charAt(0).toUpperCase() + attr.slice(1)}`;
        }
        
        return { label, value: `${typeof effectValue === 'number' && effectValue > 0 && !String(effectValue).includes('%') ? '+' : ''}${effectValue}` };
    }, [skill, maestriaLevel, personaje.statsDerivadas.dañoQuemaduraPorTurno]);
    
    const learnCost = useMemo(() => {
        const classChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
        const tierSkills = classChoices[choiceLevel as number] || [];
        const hasLearnedFromTier = tierSkills.some(s => personaje.habilidadesAprendidas.some(h => h.habilidadId === s.id));
        const levelNum = typeof choiceLevel === 'string' ? parseInt(choiceLevel, 10) : choiceLevel;

        if (!hasLearnedFromTier) return 0;

        if (isUltimate) {
            if (levelNum === 5 && personaje.clase === 'Novato') return 5;
            if (levelNum === 10) return 10;
            if (levelNum === 20) return 20;
        }
        return 1;
    }, [personaje, choiceLevel, isUltimate, skill.id]);
    
    const nextUpgradeCost = useMemo(() => {
        if (!learned || maestriaLevel >= maxMasteryLevel) return null;
        const cost = skill.maestria.costeMejora[maestriaLevel - 1];
        return cost;
    }, [learned, maestriaLevel, maxMasteryLevel, skill.maestria.costeMejora]);

    const displayCost = useMemo(() => {
        const levelIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let manaCost = skill.maestria.efectosPorNivel.costeMana?.[levelIndex] || skill.costeMana;
        let energyCost = skill.maestria.efectosPorNivel.costeEnergia?.[levelIndex] || skill.costeEnergia;

        if (manaCost) return `${manaCost} Maná`;
        if (energyCost) return `${energyCost} Energía`;
        if (skill.reutilizacionEnTurnos) return `${skill.reutilizacionEnTurnos} Turnos`;
        return 'N/A';
    }, [skill, maestriaLevel]);

    const debuffDisplayValue = useMemo(() => {
        if (!skill.efectosSecundarios || skill.efectosSecundarios.length === 0) return null;
        const debuffEffect = skill.efectosSecundarios.find(e => e.tipo === 'Debuff');
        if (!debuffEffect) return null;

        const levelIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        const effectValue = skill.maestria.efectosPorNivel.valorEfectoSecundario?.[levelIndex] || debuffEffect.valorFijo;
        
        return {
            id: debuffEffect.efectoId,
            label: debuffEffect.efectoId.charAt(0).toUpperCase() + debuffEffect.efectoId.slice(1).replace(/([A-Z])/g, ' $1'),
            value: effectValue,
            duration: debuffEffect.duracion,
        };
    }, [skill, maestriaLevel]);
    
    const renderPowerDisplay = () => {
        const powerDisplay = power !== null && (
            <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                <span className="font-bold text-primary">Poder Actual</span>
                <span className="font-mono text-2xl font-bold text-white [text-shadow:0_0_8px_white]">
                    {power}
                </span>
            </div>
        );

        const passiveDisplay = passiveEffect && (
            <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                <span className="font-bold text-primary">{passiveEffect.label}</span>
                <span className="font-mono text-2xl font-bold text-white [text-shadow:0_0_8px_white]">
                    {passiveEffect.value}
                </span>
            </div>
        );
        
        if (powerDisplay) return powerDisplay;
        if (passiveDisplay) return passiveDisplay;

        return null;
    };

    const isLocked = !learned && skill.evolucionDe && !personaje.habilidadesAprendidas.some(h => h.habilidadId === skill.evolucionDe);

    return (
        <Card className={`bg-background/40 flex flex-col h-full ${!learned ? 'border-dashed' : ''} ${isLocked ? 'opacity-50' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div>
                        <CardTitle className="text-lg">{skill.nombre}</CardTitle>
                        <CardDescription className="text-xs">{isUltimate ? `Ultimate (${skill.tipo})` : skill.tipo}</CardDescription>
                    </div>
                    {learned && isPassive && (
                         <div className="flex flex-col items-start md:items-end gap-1">
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onDowngrade(skill.id)} disabled={maestriaLevel <= 1}><Minus className="size-4"/></Button>
                                <Badge variant="secondary">Nivel {maestriaLevel}/{maxMasteryLevel}</Badge>
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onUpgrade(skill.id, 1)} disabled={maestriaLevel >= maxMasteryLevel}><Plus className="size-4"/></Button>
                            </div>
                             {nextUpgradeCost !== null && (
                                <span className="text-xs text-muted-foreground">(Próximo: {nextUpgradeCost} PJ)</span>
                            )}
                        </div>
                    )}
                    {learned && !isPassive && (
                        <div className="flex flex-col items-start md:items-end gap-1 w-full md:w-auto md:max-w-xs">
                           <div className="w-full flex items-center gap-2">
                             <div className="text-xs font-bold text-primary flex items-center gap-2">
                                <Button variant="destructive" size="icon" className="size-5" onClick={() => onMasteryDowngrade(skill.id)}><Minus className="size-3"/></Button>
                                Maestría
                                <Button variant="secondary" size="icon" className="size-5" onClick={() => onMasteryUpgrade(skill.id)}><Plus className="size-3"/></Button>
                             </div>
                             <Badge variant="secondary" className='ml-auto'>Nv. {learned.nivelMaestria}</Badge>
                           </div>
                           <Progress value={(learned.xpMaestria / learned.xpProximoNivelMaestria) * 100} className="h-2 w-full"/>
                           <span className="text-xs text-muted-foreground self-end">{learned.xpMaestria}/{learned.xpProximoNivelMaestria} XP</span>
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent className="text-sm flex-grow space-y-3">
                <p className="text-muted-foreground">{skill.descripcion}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                     {renderPowerDisplay()}
                     <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                        <span className="font-bold text-primary">Coste / Cooldown</span>
                         <span className="font-mono text-lg">
                           {displayCost}
                        </span>
                    </div>
                </div>

                {(dotHocDisplayPowers && dotHocDisplayPowers.length > 0) || debuffDisplayValue ? (
                     <div className="space-y-2 pt-2">
                         <h4 className="font-bold text-primary text-xs">Efectos Potenciales</h4>
                         {dotHocDisplayPowers?.map(dot => (
                            <div key={dot.id} className="flex justify-between items-center text-xs p-2 rounded-md bg-secondary/30">
                                <span className="font-semibold">{dot.name}</span>
                                <span className="font-mono font-bold">{dot.power} / turno</span>
                            </div>
                         ))}
                         {debuffDisplayValue && (
                             <div className="flex flex-col gap-2 p-2 rounded-md bg-secondary/30 text-xs">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold">{debuffDisplayValue.label}</span>
                                    <span className="font-mono font-bold">{debuffDisplayValue.value}</span>
                                </div>
                                <div className="flex justify-between items-center text-muted-foreground">
                                    <span className="font-semibold flex items-center gap-1"><Clock className="size-3"/> Duración</span>
                                    <span className="font-mono font-bold">{debuffDisplayValue.duration} turnos</span>
                                </div>
                             </div>
                         )}
                    </div>
                ): null}

                 <div>
                    <div className="flex items-center gap-2">
                         <span className="font-bold text-primary text-xs">Atributos y Efectos</span>
                          <Dialog>
                            <DialogTrigger asChild>
                                <button><HelpCircle className="size-4 text-muted-foreground cursor-pointer" /></button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                                <DialogHeader>
                                    <DialogTitle>Detalles de: {skill.nombre}</DialogTitle>
                                </DialogHeader>
                                <ScrollArea className="max-h-[60vh] pr-4">
                                    <div className="space-y-2 text-sm">
                                        {skill.escalaCon && skill.escalaCon.length > 0 && (
                                            <p>Escala con: {skill.escalaCon.map(s => `${s.atributo} (x${s.modificador})`).join(', ')}.</p>
                                        )}
                                        {skill.efectosSecundarios && skill.efectosSecundarios.map((efecto, index) => {
                                            const powerInfo = efecto.tipo === 'DoT' ? dotHocDisplayPowers?.find(d => d.id === efecto.efectoId) : null;
                                            const debuffInfo = efecto.tipo === 'Debuff' ? debuffDisplayValue : null;
                                            return (
                                                <p key={index} className="mt-1">
                                                    Tiene un {efecto.probabilidad * 100}% de probabilidad de aplicar 
                                                    {' '}<span className='font-bold text-primary'>{efecto.efectoId}</span>
                                                    {powerInfo ? `, infligiendo ${powerInfo.power} de daño por turno` : ''}
                                                    {debuffInfo ? `, reduciendo la Agilidad en un ${debuffInfo.value}` : ''}
                                                    {' '}durante {efecto.duracion} turnos.
                                                </p>
                                            )
                                        })}
                                         {(!skill.escalaCon || skill.escalaCon.length === 0) && (!skill.efectosSecundarios || skill.efectosSecundarios.length === 0) && (
                                            <p>Esta habilidad no tiene escalados ni efectos secundarios directos.</p>
                                        )}
                                    </div>
                                </ScrollArea>
                            </DialogContent>
                          </Dialog>
                    </div>
                    <div className="flex gap-2 mt-1">
                        {skill.escalaCon?.map((escala, index) => (
                             <div key={index} className="p-2 rounded-md bg-secondary/30 cursor-help">
                                {attributeIcons[escala.atributo as keyof typeof attributeIcons]}
                            </div>
                        ))}
                         {skill.tipo === 'Pasiva' && !skill.escalaCon && (
                             <div className="p-2 rounded-md bg-secondary/30">
                                <Zap className="inline-block size-4" />
                            </div>
                        )}
                        {skill.efectosSecundarios?.map(efecto => {
                            if (efecto.efectoId === 'quemadura') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-orange-400"><Flame className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'congelacionProfunda') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-cyan-400"><Snowflake className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'cuchillaViento') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-blue-300"><Wind className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'electrocucion') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-yellow-300"><SparklesIcon className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'corrupcionArcana') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-purple-400"><ShieldAlert className="inline-block size-4" /></div>
                            return null;
                        })}
                    </div>
                </div>
            </CardContent>
            <CardFooter className="p-3">
                 {learned ? (
                    <Button variant="destructive" className="w-full" onClick={() => onForget(skill.id, choiceLevel)}>Olvidar Linaje</Button>
                ) : (
                    <Button className="w-full" onClick={() => onLearn(skill, choiceLevel)} disabled={isLocked}>
                       {isLocked ? <><Lock className="mr-2"/> Bloqueado</> : `Aprender ${learnCost > 0 ? `(Coste: ${learnCost} PJ)` : ''}`}
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
};

const getSkillChoicesForLevelBlock = (classChoices: Record<string, Habilidad[]>, startLevel: number, endLevel: number) => {
    const relevantLevels = Object.keys(classChoices)
        .map(Number)
        .filter(level => level >= startLevel && level <= endLevel)
        .sort((a, b) => a - b);
    
    return relevantLevels.map(level => ({
        level,
        skills: classChoices[level]
    }));
};

export function SkillAcademy({
    personaje,
    onLearnSkill,
    onUpgradeSkill,
    onDowngradeSkill,
    onForgetSkill,
    onMasteryUpgrade,
    onMasteryDowngrade,
    totalAttributes,
}: {
    personaje: Personaje;
    onLearnSkill: (skill: Habilidad, level: number | string) => void;
    onUpgradeSkill: (skillId: string, amount: number) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string, level: number | string) => void;
    onMasteryUpgrade: (skillId: string) => void;
    onMasteryDowngrade: (skillId: string) => void;
    totalAttributes: any;
}) {
    const classChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
    const levelBlocks = [
        { start: 1, end: 10 },
        { start: 11, end: 20 },
        { start: 21, end: 30 },
        { start: 31, end: 40 },
        { start: 41, end: 50 },
    ];
    
    const skillsByBlock = levelBlocks.map(block => ({
        ...block,
        choices: getSkillChoicesForLevelBlock(classChoices, block.start, block.end)
    }));

    // Componente interno para gestionar su propio estado de apertura
    const SkillLineage = ({ baseSkill, ...props }: { baseSkill: Habilidad, personaje: Personaje, [key: string]: any }) => {
        const [isOpen, setIsOpen] = useState(false);
    
        const lineage: Habilidad[] = useMemo(() => {
            const result: Habilidad[] = [];
            let currentSkill: Habilidad | undefined = baseSkill;
            while (currentSkill) {
                result.push(currentSkill);
                const nextId = currentSkill.evoluciones?.siguienteHabilidadId;
                currentSkill = nextId ? ALL_SKILLS_MAP[nextId] : undefined;
            }
            return result;
        }, [baseSkill]);
    
        const baseLearned = personaje.habilidadesAprendidas.some(h => h.habilidadId === baseSkill.id);
    
        if (!baseLearned && baseSkill.evolucionDe) return null;
    
        return (
            <Card className="bg-black/20 p-4 border-white/10">
                <button className="w-full flex justify-between items-center text-left" onClick={() => setIsOpen(!isOpen)}>
                    <h4 className="text-lg font-semibold">{baseSkill.nombre} Linaje</h4>
                    {isOpen ? <ChevronDown /> : <ChevronRight />}
                </button>
                {isOpen && (
                    <div className="mt-4 space-y-4">
                        {lineage.map(skill => (
                             <SkillCardComponent
                                key={skill.id}
                                skill={skill}
                                personaje={personaje}
                                {...props}
                             />
                        ))}
                    </div>
                )}
            </Card>
        )
    }

    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-glow-primary flex items-center gap-2">
                    <GraduationCap /> Academia de Habilidades
                </CardTitle>
                <CardDescription className="flex justify-between items-center">
                    <span>Invierte Puntos de Job (PJ) para aprender y mejorar las habilidades de tu Maniquí.</span>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[48rem] pr-4">
                    <Accordion type="multiple" defaultValue={['1-10']} className="w-full space-y-4">
                        {skillsByBlock.map(({ start, end, choices }) => (
                             <AccordionItem key={`${start}-${end}`} value={`${start}-${end}`} className="bg-black/20 border-white/10 rounded-lg px-4" disabled={choices.length === 0}>
                                 <AccordionTrigger className="text-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                                    <div className="flex items-center gap-4">
                                        <span>Nivel de Job {start}-{end}</span>
                                        {choices.length === 0 && <Lock className="size-5" />}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-4 space-y-6">
                                    {choices.map(({ level, skills }) => {
                                        const isUltimateTier = skills.some(s => s.tipo === 'Ultimate');
                                        return (
                                             <div key={level}>
                                                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                                                    Elección de Nivel {level}
                                                    {isUltimateTier && <Badge variant="destructive">ULTIMATE</Badge>}
                                                </h3>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {skills.map(skill => {
                                                        // Si la habilidad es parte de una evolución pero no es la base, no la renderizamos aquí.
                                                        if (skill.evolucionDe) return null;
                                                        
                                                        // Si la habilidad tiene evoluciones, usamos el contenedor de linaje.
                                                        if (skill.evoluciones) {
                                                            return (
                                                                <SkillLineage
                                                                    key={skill.id}
                                                                    baseSkill={skill}
                                                                    personaje={personaje}
                                                                    choiceLevel={level}
                                                                    onLearn={onLearnSkill}
                                                                    onUpgrade={onUpgradeSkill}
                                                                    onDowngrade={onDowngradeSkill}
                                                                    onForget={onForgetSkill}
                                                                    onMasteryUpgrade={onMasteryUpgrade}
                                                                    onMasteryDowngrade={onMasteryDowngrade}
                                                                    totalAttributes={totalAttributes}
                                                                />
                                                            );
                                                        }

                                                        // Si es una habilidad simple sin evolución.
                                                        return (
                                                            <SkillCardComponent
                                                                key={skill.id}
                                                                skill={skill}
                                                                personaje={personaje}
                                                                choiceLevel={level}
                                                                onLearn={onLearnSkill}
                                                                onUpgrade={onUpgradeSkill}
                                                                onDowngrade={onDowngradeSkill}
                                                                onForget={onForgetSkill}
                                                                onMasteryUpgrade={onMasteryUpgrade}
                                                                onMasteryDowngrade={onMasteryDowngrade}
                                                                totalAttributes={totalAttributes}
                                                            />
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </AccordionContent>
                             </AccordionItem>
                        ))}
                    </Accordion>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}

