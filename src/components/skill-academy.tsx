/**
 * @fileOverview La Academia de Habilidades (v307.0 - La Fuente de la Verdad).
 * La academia ahora lee el árbol de habilidades directamente desde el alma
 * de la clase equipada, usando el nuevo formato `skillsByJobLevel`.
 */
'use client';

import React, { useMemo } from 'react';
import type { Personaje, Habilidad, HabilidadAprendida, Bonus } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ALL_SKILLS_MAP } from '@/lib/data/skills';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { GraduationCap, Plus, Minus, Zap, Lock, Flame, HelpCircle, Snowflake, Clock } from 'lucide-react';
import { attributeIcons } from '@/lib/icons';
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';
import { useIsMobile } from '@/hooks/use-mobile';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { PassiveBonusList } from './passive-bonus-list';
import { SOULS_MAP } from '@/lib/data/souls';

const usePassiveEffect = (skill: Habilidad, learned: HabilidadAprendida | undefined): Bonus[] | null => {
    return useMemo(() => {
        if (skill.tipo !== 'Pasiva' || !skill.stats) return null;

        const masterIndex = (learned?.nivelMaestria || 1) - 1;
        const bonuses: Bonus[] = [];

        (['flats', 'percents'] as const).forEach(type => {
            const entries = skill.stats?.[type];
            if (!entries) return;

            for (const [stat, progression] of Object.entries(entries)) {
                if (Array.isArray(progression) && masterIndex < progression.length) {
                    const iconNode = attributeIcons[stat as keyof typeof attributeIcons] || <Zap />;
                    bonuses.push({
                        stat,
                        value: `${progression[masterIndex] > 0 ? '+' : ''}${progression[masterIndex]}${type === 'percents' ? '%' : ''}`,
                        icon: React.cloneElement(iconNode as React.ReactElement, { className: 'inline-block size-4' })
                    });
                }
            }
        });

        return bonuses.length > 0 ? bonuses : null;
    }, [skill, learned]);
};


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

    const dotHocPowers = useMemo(() => calculateDotHocPower(personaje, skill), [personaje, skill]);
    const power = useMemo(() => (isPassive ? null : calculateSkillDamage(personaje, skill, learned, totalAttributes)), [personaje, skill, learned, totalAttributes, isPassive]);
    const passiveBonuses = usePassiveEffect(skill, learned);

    const nextUpgradeCost = useMemo(() => {
        if (!learned || maestriaLevel >= maxMasteryLevel || !skill.maestria?.costeMejora) return null;
        return skill.maestria.costeMejora[maestriaLevel - 1];
    }, [learned, maestriaLevel, maxMasteryLevel, skill.maestria]);

    const displayCost = useMemo(() => {
        if (isPassive) return 'Pasiva';
        if (personaje.clase === 'Novato') return 'Gratis';
        const levelIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let manaCost = skill.maestria?.efectosPorNivel?.costeMana?.[levelIndex];
        let energyCost = skill.maestria?.efectosPorNivel?.costeEnergia?.[levelIndex];
        
        if (manaCost) return `${manaCost} Maná`;
        if (energyCost) return `${energyCost} Energía`;
        if (skill.reutilizacionEnTurnos) return `${skill.reutilizacionEnTurnos} Turnos`;
        return 'N/A';
    }, [skill, maestriaLevel, isPassive, personaje.clase]);
    
    const debuffDisplayValue = useMemo(() => {
        const debuffEffect = skill.efectosSecundarios?.find(e => e.tipo === 'Debuff');
        if (!debuffEffect) return null;
        const totalProb = (debuffEffect.probabilidad * 100) + (personaje.statsDerivadas.probAturdimientoBono || 0);
        return {
            id: debuffEffect.efectoId,
            label: `Prob. ${debuffEffect.efectoId.charAt(0).toUpperCase() + debuffEffect.efectoId.slice(1)}`,
            total: `${totalProb.toFixed(0)}%`,
            duration: debuffEffect.duracion,
        };
    }, [skill, personaje.statsDerivadas.probAturdimientoBono]);

    const renderPowerDisplay = () => {
        if (isPassive) {
            return passiveBonuses ? (
                <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2 col-span-2">
                    <span className="font-bold text-primary text-center">Bonificaciones del Talento</span>
                    <div className="pt-2"><PassiveBonusList bonuses={passiveBonuses} /></div>
                </div>
            ) : null;
        }
        return power !== null ? (
            <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                <span className="font-bold text-primary">Poder Actual</span>
                <span className="font-mono text-2xl font-bold text-white [text-shadow:0_0_8px_white]">{power}</span>
            </div>
        ) : null;
    };

    const isLocked = !learned && (personaje.job.nivelJob < skill.nivelRequerido);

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
                                    <span className="font-semibold capitalize flex items-center gap-1">{debuffDisplayValue.label}</span>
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
                    <Button variant="destructive" className="w-full" onClick={() => onForget(skill.id)}>Olvidar</Button>
                ) : (
                    <Button className="w-full" onClick={() => onLearn(skill)} disabled={isLocked}>
                       {isLocked ? <><Lock className="mr-2"/> Nivel Job {skill.nivelRequerido}</> : `Aprender`}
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
    const soul = SOULS_MAP[soulId];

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
                                        {active && <SkillCardComponent skill={active} {...skillCardProps} />}
                                        {passive && <SkillCardComponent skill={passive} {...skillCardProps} />}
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
