/**
 * @fileOverview La Academia de Habilidades (v41.0 - El Grimorio Exportado).
 * Se exporta el componente LearnedSkillsViewer para que pueda ser invocado desde otros santuarios.
 */
'use client';

import React, { useMemo, useState } from 'react';
import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ALL_SKILL_CHOICES, ALL_SKILLS_MAP, ALL_SKILLS_TEST } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { GraduationCap, Plus, Minus, Zap, Lock, Flame, HelpCircle, Wind, ShieldAlert, Sparkles as SparklesIcon, ChevronDown, ChevronRight, Snowflake, Clock, BookHeart, Star, Search, BookOpen } from 'lucide-react';
import { attributeIcons } from '@/lib/icons';
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';
import { Progress } from './ui/progress';
import { useIsMobile } from '@/hooks/use-mobile';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Separator } from './ui/separator';
import { Input } from './ui/input';

const SkillCardComponent = ({
    skill,
    personaje,
    choiceLevel,
    onLearn,
    onUpgrade,
    onDowngrade,
    onForget,
    handleMasteryUpgrade,
    handleMasteryDowngrade,
    totalAttributes,
}: {
    skill: Habilidad;
    personaje: Personaje;
    choiceLevel: number | string;
    onLearn: (skill: Habilidad, level: number | string) => void;
    onUpgrade: (skillId: string, amount: number) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string, level: number | string) => void;
    handleMasteryUpgrade: (skillId: string) => void;
    handleMasteryDowngrade: (skillId: string) => void;
    totalAttributes: any;
}) => {
    const learned = personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id);
    const maestriaLevel = learned ? learned.nivelMaestria : 1;
    const maxMasteryLevel = skill.maestria.efectosPorNivel.valor?.length || 1;
    const isUltimate = skill.tipo === 'Ultimate';
    const isPassive = skill.tipo === 'Pasiva';

    const dotHocPowers = useMemo(() => {
        return calculateDotHocPower(personaje, skill);
    }, [personaje, skill]);

    const power = useMemo(() => {
        if (skill.tipo === 'Pasiva') return null;
        return calculateSkillDamage(personaje, skill, learned, totalAttributes);
    }, [personaje, skill, learned, totalAttributes]);
    
    const passiveEffect = useMemo(() => {
        if (skill.tipo !== 'Pasiva' || !skill.bono) return null;
        
        if (skill.id === 'skill-mage-fire-passive-1') {
            return {
                label: 'Daño por Quemadura',
                value: personaje.statsDerivadas.dañoQuemaduraPorTurno
            };
        }

        const masterIndex = (learned?.nivelMaestria || 1) - 1;
        const effectValue = skill.bono.valorPorNivel[masterIndex];

        if (effectValue === undefined) return null;
        
        let label = "Efecto";
        const bonoTipo = skill.bono.tipo;

        if (bonoTipo.toLowerCase().includes('porcentual') || bonoTipo.toLowerCase().includes('prob')) {
            label = bonoTipo.replace(/([A-Z])/g, ' $1').replace('Bono', 'Bono ').replace('Porcentual','').replace('Prob','Prob.').trim();
            label = label.charAt(0).toUpperCase() + label.slice(1);
        } else if (bonoTipo in attributeIcons) {
            label = `Bono ${bonoTipo.charAt(0).toUpperCase() + bonoTipo.slice(1)}`;
        }

        const isPercentage = typeof effectValue === 'string' && effectValue.includes('%');
        let displayValue = `${typeof effectValue === 'number' && effectValue > 0 ? '+' : ''}${effectValue}${isPercentage ? '' : (bonoTipo.includes('Porcentual') || bonoTipo.includes('prob')) ? '%' : ''}`;

        return { label, value: displayValue };
    }, [skill, learned, personaje.statsDerivadas]);

    
    const learnCost = useMemo(() => {
        if (personaje.clase === 'Novato') return 0;
        
        const classChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
        const tierSkills = classChoices[choiceLevel as number] || [];
        const hasLearnedFromTier = tierSkills.some(s => personaje.habilidadesAprendidas.some(h => h.habilidadId === s.id));
        
        if (!hasLearnedFromTier) return 0;

        return isPassive ? 1 : 0;
    }, [personaje.clase, personaje.habilidadesAprendidas, choiceLevel, isPassive]);
    
    const nextUpgradeCost = useMemo(() => {
        if (!learned || maestriaLevel >= maxMasteryLevel) return null;
        const cost = skill.maestria.costeMejora[maestriaLevel - 1];
        return cost;
    }, [learned, maestriaLevel, maxMasteryLevel, skill.maestria.costeMejora]);

    const displayCost = useMemo(() => {
        const levelIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let manaCost = skill.maestria.efectosPorNivel.costeMana?.[levelIndex];
        let energyCost = skill.maestria.efectosPorNivel.costeEnergia?.[levelIndex];

        if (manaCost) return `${manaCost} Maná`;
        if (energyCost) return `${energyCost} Energía`;
        if (skill.reutilizacionEnTurnos) return `${skill.reutilizacionEnTurnos} Turnos`;
        return 'N/A';
    }, [skill, maestriaLevel]);
    
    const debuffDisplayValue = useMemo(() => {
        const debuffEffect = skill.efectosSecundarios?.find(e => e.tipo === 'Debuff' && e.efectoId === 'aturdimiento');
        if (!debuffEffect) return null;
    
        const baseProbValue = parseFloat(String(debuffEffect.valorFijo).replace('%', ''));
        const masteryValues = skill.maestria.efectosPorNivel.valorEfectoSecundario || [];
        
        const currentMasteryValue = parseFloat(String(masteryValues[maestriaLevel > 0 ? maestriaLevel - 1 : 0] || debuffEffect.valorFijo).replace('%',''));
        
        const masteryBonus = currentMasteryValue - baseProbValue;
        const passiveBonus = personaje.statsDerivadas.probAturdimientoBono || 0;
        
        const totalValue = baseProbValue + masteryBonus + passiveBonus;
        
        return {
            id: debuffEffect.efectoId,
            label: 'Prob. Aturdimiento',
            total: `${totalValue.toFixed(0)}%`,
            base: `${baseProbValue.toFixed(0)}%`,
            masteryBonus: masteryBonus > 0 ? `+${masteryBonus.toFixed(0)}%` : null,
            passiveBonus: passiveBonus > 0 ? `+${passiveBonus.toFixed(0)}%` : null,
            duration: debuffEffect.duracion,
        };
    }, [skill, maestriaLevel, personaje.statsDerivadas.probAturdimientoBono]);
    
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
                                <Button variant="destructive" size="icon" className="size-5" onClick={() => handleMasteryDowngrade(skill.id)}><Minus className="size-3"/></Button>
                                Maestría
                                <Button variant="secondary" size="icon" className="size-5" onClick={() => handleMasteryUpgrade(skill.id)}><Plus className="size-3"/></Button>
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
                        <span className="font-mono text-lg">{displayCost}</span>
                    </div>
                </div>

                {(dotHocPowers && dotHocPowers.length > 0) || debuffDisplayValue ? (
                     <div className="space-y-2 pt-2">
                         <h4 className="font-bold text-primary text-xs">Efectos Potenciales</h4>
                         {dotHocPowers?.filter(e => e.type === 'DoT').map(dot => (
                            <div key={dot.id} className="flex justify-between items-center text-xs p-2 rounded-md bg-secondary/30">
                                <span className="font-semibold">{dot.name} (DoT)</span>
                                <span className="font-mono font-bold text-red-400">{dot.power} / turno</span>
                            </div>
                         ))}
                         {dotHocPowers?.filter(e => e.type === 'HoT').map(hot => (
                            <div key={hot.id} className="flex justify-between items-center text-xs p-2 rounded-md bg-secondary/30">
                                <span className="font-semibold">{hot.name} (HoT)</span>
                                <span className="font-mono font-bold text-green-400">{hot.power} / turno</span>
                            </div>
                         ))}
                         {debuffDisplayValue && (
                             <div className="flex flex-col gap-1 p-2 rounded-md bg-secondary/30 text-xs">
                                <div className="flex justify-between items-center">
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <span className="font-semibold capitalize cursor-help flex items-center gap-1">{debuffDisplayValue.label} <HelpCircle className="size-3 text-muted-foreground"/></span>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <div className="text-xs space-y-1">
                                                    <p>Base: {debuffDisplayValue.base}</p>
                                                    {debuffDisplayValue.masteryBonus && <p>Maestría: <span className="text-green-400">{debuffDisplayValue.masteryBonus}</span></p>}
                                                    {debuffDisplayValue.passiveBonus && <p>Pasivas: <span className="text-cyan-400">{debuffDisplayValue.passiveBonus}</span></p>}
                                                </div>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    <span className="font-mono font-bold text-yellow-300">{debuffDisplayValue.total}</span>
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
                                            const powerInfo = efecto.tipo === 'DoT' || efecto.tipo === 'HoT' ? dotHocPowers?.find(d => d.id === efecto.efectoId) : null;
                                            const debuffInfo = efecto.tipo === 'Debuff' ? debuffDisplayValue : null;
                                            return (
                                                <p key={index} className="mt-1">
                                                    Tiene un {efecto.probabilidad * 100}% de probabilidad de aplicar 
                                                    {' '}<span className='font-bold text-primary'>{efecto.efectoId}</span>
                                                    {powerInfo ? `, infligiendo ${powerInfo.power} / turno` : ''}
                                                    {debuffInfo ? `, con una probabilidad total de ${debuffInfo.total}` : ''}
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
                            if (efecto.efectoId === 'aturdimiento') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-yellow-300"><Zap className="inline-block size-4" /></div>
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

// --- Componente de Linaje de Habilidad con estado interno ---
const SkillLineage = (props: React.ComponentProps<typeof SkillCardComponent> & { baseSkill: Habilidad }) => {
    const { baseSkill, ...rest } = props;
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

    const baseLearned = props.personaje.habilidadesAprendidas.some(h => h.habilidadId === baseSkill.id);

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
                            {...rest}
                         />
                    ))}
                </div>
            )}
        </Card>
    )
}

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
    handleMasteryUpgrade,
    handleMasteryDowngrade,
    totalAttributes,
    merchantSkills,
}: {
    personaje: Personaje;
    onLearnSkill: (skill: Habilidad, level: number | string) => void;
    onUpgradeSkill: (skillId: string, amount: number) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string, level: number | string) => void;
    handleMasteryUpgrade: (skillId: string) => void;
    handleMasteryDowngrade: (skillId: string) => void;
    totalAttributes: any;
    merchantSkills: Habilidad[];
}) {
    const classChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
    const levelBlocks = [
        { start: 1, end: 9 },
    ];
    
    const skillsByBlock = levelBlocks.map(block => ({
        ...block,
        choices: getSkillChoicesForLevelBlock(classChoices, block.start, block.end)
    }));

    const skillCardProps = {
        personaje,
        onLearn: onLearnSkill,
        onUpgrade: onUpgradeSkill,
        onDowngrade: onDowngradeSkill,
        onForget: onForgetSkill,
        handleMasteryUpgrade,
        handleMasteryDowngrade,
        totalAttributes,
    };

    const learnedMerchantSkills = personaje.habilidadesAprendidas.filter(h => 
        merchantSkills.some(ms => ms.id === h.habilidadId)
    );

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
                    <Accordion type="multiple" defaultValue={['1-9']} className="w-full space-y-4">
                        {skillsByBlock.map(({ start, end, choices }) => (
                            <React.Fragment key={`${start}-${end}`}>
                                <AccordionItem value={`${start}-${end}`} className="bg-black/20 border-white/10 rounded-lg px-4" disabled={choices.length === 0}>
                                    <AccordionTrigger className="text-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                                        <div className="flex items-center gap-4">
                                            <span>Nivel de Job {start}-{end}</span>
                                            {choices.length === 0 && <Lock className="size-5" />}
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-4 space-y-2">
                                        <Accordion type="multiple" defaultValue={choices.map(c => `level-${c.level}`)} className="w-full space-y-4">
                                            {choices.map(({ level, skills }) => {
                                                if (!skills) return null; // Guardián del Vacío
                                                
                                                const isUltimateTier = skills.some(s => s.tipo === 'Ultimate');
                                                
                                                return (
                                                    <AccordionItem key={level} value={`level-${level}`} className="border-b-0">
                                                        <AccordionTrigger className="text-lg font-semibold hover:no-underline bg-background/20 px-4 rounded-md">
                                                            <div className="flex items-center gap-2">
                                                                Elección de Nivel {level}
                                                                {isUltimateTier && <Badge variant="destructive">ULTIMATE</Badge>}
                                                            </div>
                                                        </AccordionTrigger>
                                                        <AccordionContent className="pt-4 space-y-4">
                                                            {skills.map(skill => {
                                                                if (skill.evolucionDe) return null;
                                                                if (skill.evoluciones) {
                                                                    return <SkillLineage key={skill.id} baseSkill={skill} choiceLevel={level} {...skillCardProps} />;
                                                                }
                                                                return <SkillCardComponent key={skill.id} skill={skill} choiceLevel={level} {...skillCardProps} />;
                                                            })}
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                )
                                            })}
                                        </Accordion>
                                    </AccordionContent>
                                </AccordionItem>
                            </React.Fragment>
                        ))}
                         <AccordionItem value="ultimates" className="bg-black/20 border-destructive/50 rounded-lg px-4">
                            <AccordionTrigger className="text-xl font-semibold text-destructive hover:no-underline">
                                <div className="flex items-center gap-4">
                                    <Star className="text-destructive" /> Ultimates
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pt-4 text-center text-muted-foreground">
                                (Santuario en construcción)
                            </AccordionContent>
                        </AccordionItem>
                        
                         <AccordionItem value="acquired-skills" className="bg-black/20 border-yellow-400/50 rounded-lg px-4">
                            <AccordionTrigger className="text-xl font-semibold text-yellow-400 hover:no-underline">
                                Grimorio del Tutor
                            </AccordionTrigger>
                            <AccordionContent className="pt-4 space-y-4">
                                {learnedMerchantSkills.length > 0 ? (
                                    learnedMerchantSkills.map(learned => {
                                        const skillDef = ALL_SKILLS_MAP[learned.habilidadId];
                                        if (!skillDef) return null;
                                        if (skillDef.evoluciones && !skillDef.evolucionDe) {
                                             return <SkillLineage key={skillDef.id} baseSkill={skillDef} choiceLevel={0} {...skillCardProps} />;
                                        }
                                        if (!skillDef.evolucionDe) {
                                            return <SkillCardComponent key={skillDef.id} skill={skillDef} choiceLevel={0} {...skillCardProps} />;
                                        }
                                        return null;
                                    })
                                ) : (
                                    <p className="text-center text-muted-foreground p-4">No has aprendido ninguna habilidad de un Tutor.</p>
                                )}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}

export function LearnedSkillsViewer({ personaje }: { personaje: Personaje }) {
    const activeSkills = personaje.habilidadesAprendidas.filter(h => {
        const def = ALL_SKILLS_MAP[h.habilidadId];
        return def && def.tipo !== 'Pasiva';
    });
    const passiveSkills = personaje.habilidadesAprendidas.filter(h => {
        const def = ALL_SKILLS_MAP[h.habilidadId];
        return def && def.tipo === 'Pasiva';
    });

    const SkillItem = ({ skill: learnedSkill }: { skill: HabilidadAprendida }) => {
        const skillDef = ALL_SKILLS_MAP[learnedSkill.habilidadId];
        if (!skillDef) return null;
        return (
            <div className="flex justify-between items-center p-2 bg-background/50 rounded-md">
                <span className="font-semibold">{skillDef.nombre}</span>
                <Badge variant="secondary">Nv. {learnedSkill.nivelMaestria}</Badge>
            </div>
        );
    };

    return (
        <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">Activas</TabsTrigger>
                <TabsTrigger value="passive">Pasivas</TabsTrigger>
            </TabsList>
            <TabsContent value="active">
                <ScrollArea className="h-48 pr-2">
                    {activeSkills.length > 0 ? (
                        <div className="space-y-2">
                            {activeSkills.map(s => <SkillItem key={s.habilidadId} skill={s} />)}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground pt-12">Ninguna habilidad activa aprendida.</p>
                    )}
                </ScrollArea>
            </TabsContent>
            <TabsContent value="passive">
                 <ScrollArea className="h-48 pr-2">
                    {passiveSkills.length > 0 ? (
                        <div className="space-y-2">
                            {passiveSkills.map(s => <SkillItem key={s.habilidadId} skill={s} />)}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground pt-12">Ninguna habilidad pasiva aprendida.</p>
                    )}
                </ScrollArea>
            </TabsContent>
        </Tabs>
    );
};

const SkillDetailsContent = ({ skill }: { skill: Habilidad }) => {
    const dotHocDisplayPowers = (skill: Habilidad) => {
        return skill.efectosSecundarios?.filter(e => e.tipo === 'DoT' || e.tipo === 'HoT');
    };

    return (
         <div className="space-y-3 p-4">
            <h4 className="font-bold text-lg text-primary">{skill.nombre}</h4>
            <p className="text-sm text-muted-foreground">{skill.descripcion}</p>
            <Separator />
            <div className="text-xs space-y-1">
                {skill.escalaCon && skill.escalaCon.length > 0 && (
                    <p><strong>Escala con:</strong> {skill.escalaCon.map(s => `${s.atributo} (x${s.modificador})`).join(', ')}</p>
                )}
                 {dotHocDisplayPowers(skill)?.map((efecto, index) => (
                    <p key={index} className="mt-1">
                        <strong>Efecto:</strong> {efecto.probabilidad * 100}% de aplicar {' '}
                        <span className='font-bold text-primary'>{efecto.efectoId}</span> por {efecto.duracion} turnos.
                    </p>
                ))}
                <p><strong>Coste:</strong> {skill.costeMana ? `${skill.costeMana} Maná` : skill.costeEnergia ? `${skill.costeEnergia} Energía` : skill.reutilizacionEnTurnos ? `${skill.reutilizacionEnTurnos} Turnos` : 'N/A'}</p>
            </div>
        </div>
    )
}


export const SkillGlossarySearch = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [open, setOpen] = useState(false);
    const isMobile = useIsMobile();

    const filteredSkills = React.useMemo(() => {
        if (!searchTerm) return [];
        return ALL_SKILLS_TEST.filter(skill =>
            skill.nombre.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                 <Button variant="outline" size="icon" title="Buscar Habilidad en el Grimorio">
                    <Search />
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl">
                        <BookOpen />
                        El Ojo del Sabio: Grimorio Universal
                    </DialogTitle>
                </DialogHeader>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Buscar habilidad por nombre..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex-grow min-h-0">
                    <ScrollArea className="h-full pr-4">
                        {searchTerm && filteredSkills.length > 0 ? (
                            <div className="space-y-2">
                                {filteredSkills.map(skill => {
                                    const buttonContent = (
                                        <div className='w-full'>
                                            <p className="font-semibold">{skill.nombre}</p>
                                            <p className="text-xs text-muted-foreground">{skill.tipo} - Nivel {skill.nivelRequerido}</p>
                                        </div>
                                    );

                                    if (isMobile) {
                                        return (
                                            <Dialog key={skill.id}>
                                                <DialogTrigger asChild>
                                                    <Button variant="ghost" className="w-full justify-start text-left h-auto">
                                                        {buttonContent}
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <SkillDetailsContent skill={skill} />
                                                </DialogContent>
                                            </Dialog>
                                        )
                                    }

                                    return (
                                        <Popover key={skill.id}>
                                            <PopoverTrigger asChild>
                                                <Button variant="ghost" className="w-full justify-start text-left h-auto">
                                                    {buttonContent}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent side="bottom" align="start" className="w-[--radix-popover-trigger-width]">
                                                <SkillDetailsContent skill={skill} />
                                            </PopoverContent>
                                        </Popover>
                                    )
                                })}
                            </div>
                        ) : (
                             <div className="text-center text-muted-foreground pt-16">
                                <p>Escribe en el buscador para encontrar una habilidad.</p>
                            </div>
                        )}
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    );
};
