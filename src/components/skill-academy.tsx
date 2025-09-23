/**
 * @fileOverview La Academia de Habilidades (v16.0 - El Espejo del Alma en el Grimorio).
 * El tooltip de habilidad ahora muestra el poder REAL de los DoTs/HoTs, calculado
 * directamente desde las statsDerivadas del personaje.
 */
'use client';

import React, { useMemo } from 'react';
import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ALL_SKILL_CHOICES, ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { GraduationCap, Plus, Minus, Zap, Lock, Flame, HelpCircle } from 'lucide-react';
import { attributeIcons } from '@/lib/icons';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { calculateDotHocPower } from '@/lib/combat';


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
    const isUltimate = skill.tipo === 'Ultimate';

    const power = useMemo(() => {
        if (skill.tipo === 'Pasiva') return 0;
        return calculateSkillDamage(personaje, skill, learned, totalAttributes);
    }, [personaje, skill, learned, totalAttributes, calculateSkillDamage]);

    const passiveEffect = useMemo(() => {
        if (skill.tipo !== 'Pasiva') return null;
        
        const masterIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let effectValue: string | number | undefined;

        if (maestriaLevel === 0) { // Si no se ha aprendido, mostrar el valor del nivel 1
             effectValue = skill.maestria.efectosPorNivel.valor?.[0];
        } else {
             effectValue = skill.maestria.efectosPorNivel.valor?.[masterIndex];
        }

        if (effectValue === undefined) return null;
        
        let label = "Efecto";
        if (skill.nombre.includes('Mente Arcanista')) label = "Maná Máx.";
        else if (skill.nombre.includes('Afinidad Elemental')) label = "Bono Mágico";
        else if (skill.escalaCon && skill.escalaCon.length > 0) {
            const attr = skill.escalaCon[0].atributo;
            label = `Bono ${attr.charAt(0).toUpperCase() + attr.slice(1)}`;
        }
        
        return { label, value: `${typeof effectValue === 'number' && effectValue > 0 && !String(effectValue).includes('%') ? '+' : ''}${effectValue}` };

    }, [skill, maestriaLevel]);
    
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
        if (!learned || maestriaLevel >= maxLevel) return null;
        const cost = skill.maestria.costeMejora[maestriaLevel - 1]; // El coste para ir de nivel X a X+1 está en el índice X-1
        return cost;
    }, [learned, maestriaLevel, maxLevel, skill.maestria.costeMejora]);

    const dotHocDisplayPower = useMemo(() => {
        if (!skill.efectoSecundario || (skill.efectoSecundario.tipo !== 'DoT' && skill.efectoSecundario.tipo !== 'HoT')) return null;
    
        const effectId = skill.efectoSecundario.efectoId;
        const keyMap: Record<string, keyof Personaje['statsDerivadas']> = {
            'quemadura': 'dañoQuemaduraPorTurno',
            'veneno': 'dañoVenenoPorTurno',
            'sangrado': 'dañoSangradoPorTurno',
            'regeneracion': 'curacionRegeneracionPorTurno',
            'corrupcion_arcana': 'dañoCorrupcionArcanaPorTurno',
            'maldicion_necrotica': 'dañoMaldicionNecroticaPorTurno',
            'congelacion_profunda': 'dañoCongelacionProfundaPorTurno',
            'electrocucion': 'dañoElectrocuciónPorTurno',
            'descomposicion_acida': 'dañoDescomposicionAcidaPorTurno',
            'plaga_de_langostas': 'dañoPlagaDeLangostasPorTurno',
            'tormento_psiquico': 'drenadoTormentoPsiquicoPorTurno',
            'restauracion_mana': 'restauracionManaPorTurno',
            'restauracion_energia': 'restauracionEnergiaPorTurno',
            'escudo_de_luz': 'escudoDeLuzPorTurno'
        };
    
        const statKey = keyMap[effectId];
        if (statKey && statKey in personaje.statsDerivadas) {
            return personaje.statsDerivadas[statKey] as number;
        }
    
        return calculateDotHocPower(personaje, skill);
    
    }, [personaje, skill]);

    return (
        <Card className={`bg-background/40 flex flex-col h-full ${!learned ? 'border-dashed' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg">{skill.nombre}</CardTitle>
                        <CardDescription className="text-xs">{isUltimate ? `Ultimate (${skill.tipo})` : skill.tipo}</CardDescription>
                    </div>
                    {learned && (
                         <div className="flex flex-col items-end gap-1">
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onDowngrade(skill.id)} disabled={maestriaLevel <= 1}><Minus className="size-4"/></Button>
                                <Badge variant="secondary">Nivel {maestriaLevel}/{maxLevel}</Badge>
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onUpgrade(skill.id, 1)} disabled={maestriaLevel >= maxLevel}><Plus className="size-4"/></Button>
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
                    <div className="flex items-center gap-2">
                         <span className="font-bold text-primary text-xs">Atributos y Efectos</span>
                         <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger>
                                    <HelpCircle className="size-4 text-muted-foreground cursor-help" />
                                </TooltipTrigger>
                                <TooltipContent className="max-w-xs">
                                    <h4 className="font-bold mb-1">Detalles de la Habilidad</h4>
                                    {skill.escalaCon && skill.escalaCon.length > 0 && (
                                        <p>Escala con: {skill.escalaCon.map(s => `${s.atributo} (x${s.modificador})`).join(', ')}.</p>
                                    )}
                                    {skill.efectoSecundario && (
                                        <p className="mt-1">
                                            Tiene un {skill.efectoSecundario.probabilidad * 100}% de probabilidad de aplicar 
                                            {' '}{skill.efectoSecundario.efectoId}
                                            {dotHocDisplayPower !== null && dotHocDisplayPower !== undefined && (skill.efectoSecundario.tipo === 'DoT' || skill.efectoSecundario.tipo === 'HoT') ? `, infligiendo ${dotHocDisplayPower} por turno` : ''}
                                            {skill.efectoSecundario.tipo === 'Debuff' ? ` un debuff de ${skill.efectoSecundario.valorFijo} a la estadística '${skill.efectoSecundario.stat}'` : ''}
                                            {' '}durante {skill.efectoSecundario.duracion} turnos.
                                        </p>
                                    )}
                                     {(!skill.escalaCon || skill.escalaCon.length === 0) && !skill.efectoSecundario && (
                                        <p>Esta habilidad no tiene escalados ni efectos secundarios directos.</p>
                                    )}
                                </TooltipContent>
                            </Tooltip>
                         </TooltipProvider>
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
                        {skill.efectoSecundario?.efectoId === 'quemadura' && (
                             <div className="p-2 rounded-md bg-secondary/30 cursor-help text-orange-400">
                                <Flame className="inline-block size-4" />
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
            <CardFooter className="p-3">
                 {learned ? (
                    <Button variant="destructive" className="w-full" onClick={() => onForget(skill.id, choiceLevel)}>Olvidar</Button>
                ) : (
                    <Button className="w-full" onClick={() => onLearn(skill, choiceLevel)}>
                       Aprender {learnCost > 0 && `(Coste: ${learnCost} PJ)`}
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
                                                    {skills.map(skill => (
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
