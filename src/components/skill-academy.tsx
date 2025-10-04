/**
 * @fileOverview La Academia de Habilidades (v306.0 - La Senda del Alma).
 * Se refactoriza para leer la estructura `skillsByJobLevel` del alma del personaje.
 * Abandona la lógica de "elecciones" por una visualización directa del árbol de habilidades.
 */
'use client';

import React, { useMemo, useState } from 'react';
import type { Personaje, Habilidad, HabilidadAprendida, Bonus } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { GraduationCap, Plus, Minus, Zap, Lock, Flame, HelpCircle, Wind, ShieldAlert, Sparkles as SparklesIcon, ChevronDown, ChevronRight, Snowflake, Clock, BookHeart, Star, Search, BookOpen, Hammer, Shield } from 'lucide-react';
import { attributeIcons } from '@/lib/icons';
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';
import { useIsMobile } from '@/hooks/use-mobile';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { PassiveBonusList } from './passive-bonus-list';
import { SOULS } from '@/lib/data/test/personajes/souls';


const SkillCardComponent = ({
    skill,
    personaje,
    onLearn,
    onUpgrade,
    onDowngrade,
    onForget,
    totalAttributes,
}: {
    skill: Habilidad;
    personaje: Personaje;
    onLearn: (skill: Habilidad) => void;
    onUpgrade: (skillId: string) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string) => void;
    totalAttributes: any;
}) => {
    const learned = personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id);
    const maestriaLevel = learned ? learned.nivelMaestria : 1;
    const maxMasteryLevel = (skill.maestria?.costeMejora?.length || 0) + 1;
    const isUltimate = skill.tipo === 'Ultimate' || skill.esUltimate;
    const isPassive = skill.tipo === 'Pasiva';

    const dotHocPowers = useMemo(() => {
        return calculateDotHocPower(personaje, skill);
    }, [personaje, skill]);

    const power = useMemo(() => {
        if (isPassive) return null;
        return calculateSkillDamage(personaje, skill, learned, totalAttributes);
    }, [personaje, skill, learned, totalAttributes, isPassive]);
    
    const passiveBonuses = useMemo((): Bonus[] | null => {
        if (!isPassive || !skill.stats) return null;

        const masterIndex = (learned?.nivelMaestria || 1) - 1;
        const bonuses: Bonus[] = [];

        // Molde unificado para flats y percents
        (['flats', 'percents'] as const).forEach(type => {
            const entries = skill.stats?.[type];
            if (!entries) return;

            for (const [stat, progression] of Object.entries(entries)) {
                if (Array.isArray(progression) && masterIndex < progression.length) {
                    const iconNode = attributeIcons[stat as keyof typeof attributeIcons] || <Zap />;
                    bonuses.push({
                        stat,
                        value: `+${progression[masterIndex]}${type === 'percents' ? '%' : ''}`,
                        icon: React.cloneElement(iconNode as React.ReactElement, { className: 'inline-block size-4' })
                    });
                }
            }
        });

        return bonuses.length > 0 ? bonuses : null;
    }, [skill, learned, isPassive]);

    const nextUpgradeCost = useMemo(() => {
        if (!learned || maestriaLevel >= maxMasteryLevel || !skill.maestria || !skill.maestria.costeMejora) return null;
        const cost = skill.maestria.costeMejora[maestriaLevel - 1];
        return cost;
    }, [learned, maestriaLevel, maxMasteryLevel, skill.maestria]);

    const displayCost = useMemo(() => {
        if (isPassive) return 'Pasiva';
        const levelIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let manaCost = skill.maestria?.efectosPorNivel?.costeMana?.[levelIndex];
        let energyCost = skill.maestria?.efectosPorNivel?.costeEnergia?.[levelIndex];
        
        if (personaje.clase === 'Novato') return 'Gratis';

        if (manaCost) return `${manaCost} Maná`;
        if (energyCost) return `${energyCost} Energía`;
        if (skill.reutilizacionEnTurnos) return `${skill.reutilizacionEnTurnos} Turnos`;
        return 'N/A';
    }, [skill, maestriaLevel, isPassive, personaje.clase]);
    
    const debuffDisplayValue = useMemo(() => {
        const debuffEffect = skill.efectosSecundarios?.find(e => e.tipo === 'Debuff' && e.efectoId === 'aturdimiento');
        if (!debuffEffect || !skill.maestria || !skill.maestria.efectosPorNivel) return null;
    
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
        if (isPassive) {
             if (passiveBonuses) {
                 return (
                    <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2 col-span-2">
                        <span className="font-bold text-primary text-center">Bonificaciones del Talento</span>
                        <div className="pt-2">
                            <PassiveBonusList bonuses={passiveBonuses} />
                        </div>
                    </div>
                );
            }
             return null;
        }

        const powerDisplay = power !== null && (
            <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                <span className="font-bold text-primary">Poder Actual</span>
                <span className="font-mono text-2xl font-bold text-white [text-shadow:0_0_8px_white]">
                    {power}
                </span>
            </div>
        );

        if (powerDisplay) return powerDisplay;

        return null;
    };

    const isLocked = !learned && (
      (skill.evolucionDe && !personaje.habilidadesAprendidas.some(h => h.habilidadId === skill.evolucionDe))
      || (personaje.job.nivelJob < skill.nivelRequerido)
    );

    return (
        <Card className={`bg-background/40 flex flex-col h-full ${!learned ? 'border-dashed' : ''} ${isLocked ? 'opacity-50' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div>
                        <CardTitle className="text-lg">{skill.nombre}</CardTitle>
                        <CardDescription className="text-xs">{isUltimate ? `Ultimate (${skill.tipo})` : skill.tipo}</CardDescription>
                    </div>
                    {learned && (
                         <div className="flex flex-col items-start md:items-end gap-1">
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onDowngrade(skill.id)} disabled={maestriaLevel <= 1}><Minus className="size-4"/></Button>
                                <Badge variant="secondary">Nivel {maestriaLevel}/{maxMasteryLevel}</Badge>
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onUpgrade(skill.id)} disabled={maestriaLevel >= maxMasteryLevel}><Plus className="size-4"/></Button>
                            </div>
                             {nextUpgradeCost !== null && (
                                <span className="text-xs text-muted-foreground">(Próximo: {nextUpgradeCost} PJ)</span>
                            )}
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent className="text-sm flex-grow space-y-3">
                <p className="text-muted-foreground">{skill.descripcion}</p>
                 <div className="grid grid-cols-2 gap-2 text-xs">
                    {renderPowerDisplay()}
                    {!isPassive && (
                        <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                            <span className="font-bold text-primary">Coste / Cooldown</span>
                            <span className="font-mono text-lg">{displayCost}</span>
                        </div>
                    )}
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
            </CardContent>
            <CardFooter className="p-3">
                 {learned ? (
                    <Button variant="destructive" className="w-full" onClick={() => onForget(skill.id)}>Olvidar Habilidad</Button>
                ) : (
                    <Button className="w-full" onClick={() => onLearn(skill)} disabled={isLocked}>
                       {isLocked ? <><Lock className="mr-2"/> Nivel {skill.nivelRequerido}</> : `Aprender`}
                    </Button>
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
    totalAttributes,
}: {
    personaje: Personaje;
    onLearnSkill: (skill: Habilidad) => void;
    onUpgradeSkill: (skillId: string) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string) => void;
    totalAttributes: any;
}) {
    const soulId = personaje.clase.toLowerCase();
    const soul = SOULS[soulId];

    if (!soul || !soul.skillsByJobLevel) {
        return (
            <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full">
                <CardHeader>
                    <CardTitle>Academia No Disponible</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">El alma de {personaje.clase} no tiene un árbol de habilidades definido.</p>
                </CardContent>
            </Card>
        );
    }
    
    const skillLevels = Object.keys(soul.skillsByJobLevel).map(Number).sort((a,b) => a - b);
    
    const skillCardProps = {
        personaje,
        onLearn: onLearnSkill,
        onUpgrade: onUpgradeSkill,
        onDowngrade: onDowngradeSkill,
        onForget: onForgetSkill,
        totalAttributes,
    };

    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-glow-primary flex items-center gap-2">
                    <GraduationCap /> Academia de Habilidades: {personaje.clase}
                </CardTitle>
                <CardDescription className="flex justify-between items-center">
                    <span>Aprende y mejora tus habilidades invirtiendo Puntos de Job (PJ).</span>
                    <Badge variant="default" className="text-base">PJ: {personaje.job.puntosJob}</Badge>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[48rem] pr-4">
                    <div className="space-y-6">
                        {skillLevels.map(level => {
                            const { active, passive } = soul.skillsByJobLevel![level];
                            return (
                                <div key={level}>
                                    <h3 className="text-lg font-semibold mb-2 text-primary">Recompensa de Nivel de Job {level}</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {active && <SkillCardComponent skill={active} choiceLevel={level} {...skillCardProps} />}
                                        {passive && <SkillCardComponent skill={passive} choiceLevel={level} {...skillCardProps} />}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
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

    const SkillItem = ({ skill }: { skill: HabilidadAprendida }) => {
        const skillDef = ALL_SKILLS_MAP[skill.habilidadId];
        if (!skillDef) return null;
        return (
            <div className="flex justify-between items-center p-2 bg-background/50 rounded-md">
                <span className="font-semibold">{skillDef.nombre}</span>
                <Badge variant="secondary">Nv. {skill.nivelMaestria}</Badge>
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
