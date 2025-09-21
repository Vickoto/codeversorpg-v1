

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen, Check, UserCheck, PlusCircle, RotateCcw, Save, Download, BarChart3, Gift } from 'lucide-react';
import { Button } from './ui/button';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, AttributeBuildPreset, EquipmentBonuses } from '@/lib/types';
import { PlayerStatusCard } from './player-status-card';
import { Separator } from './ui/separator';
import { SkillAcademy } from './skill-academy';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import Image from 'next/image';
import { Progress } from './ui/progress';
import { Dialog, DialogTrigger, DialogContent } from './ui/dialog';
import { CharacterStatusModal } from './character-status-modal';
import { SimulationArmory } from './simulation-armory';


const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];

function AttributeManager({ personaje, equipmentBonuses, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: {
    personaje: Personaje;
    equipmentBonuses: EquipmentBonuses;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) {
    return (
        <Card className='bg-secondary/30'>
            <CardHeader>
                <CardTitle>Atributos Primarios</CardTitle>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-2'>
                    <CardDescription>Puntos: {personaje.puntosDisponibles}</CardDescription>
                    <div className="flex gap-2 items-center">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="secondary"><BarChart3/> Ver Stats</Button>
                            </DialogTrigger>
                            <CharacterStatusModal personaje={personaje} equipmentBonuses={equipmentBonuses} />
                        </Dialog>
                        <TooltipProvider>
                        
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button onClick={onSaveBuild} size="icon" variant="outline"><Save/></Button>
                                </TooltipTrigger>
                                <TooltipContent><p>Guardar Build</p></TooltipContent>
                            </Tooltip>
                             <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button onClick={onLoadBuild} size="icon"><Download/></Button>
                                </TooltipTrigger>
                                <TooltipContent><p>Cargar Build</p></TooltipContent>
                            </Tooltip>
                             <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button onClick={onResetAttributes} size="icon" variant="destructive"><RotateCcw/></Button>
                                </TooltipTrigger>
                                <TooltipContent><p>Resetear Atributos</p></TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                {atributosCanónicos.map((attr) => (
                    <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-background/50">
                        <span className="font-semibold capitalize">{attr}</span>
                        <div className="flex items-center gap-4">
                            <span className="text-primary font-bold text-lg w-8 text-center">
                                {personaje.atributos[attr] || 0}
                            </span>
                            <Button size="icon" className="size-7" disabled={personaje.puntosDisponibles <= 0} onClick={() => onAttributeIncrease(attr)}>
                                <PlusCircle className="size-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}


function EnemyStatusCard({ enemy }: { enemy: typeof INFERNAL_DRAGON_DUMMY }) {
    const hpPercentage = (enemy.hp / enemy.maxHp) * 100;
    return (
         <Card className="bg-secondary/30 h-full flex flex-col justify-center">
            <CardContent className="p-4 flex flex-col items-center gap-4">
                <Image
                    src={enemy.avatarUrl}
                    alt={enemy.name}
                    width={100}
                    height={100}
                    className="rounded-full border-2 border-destructive"
                    data-ai-hint={enemy.imageHint}
                />
                <div className="flex-grow space-y-2 w-full text-center">
                    <h3 className="text-2xl font-bold text-destructive">{enemy.name}</h3>
                    <div>
                        <div className="flex justify-between font-mono text-lg mb-1">
                            <span>HP</span>
                            <span>{Math.ceil(enemy.hp)}/{enemy.maxHp}</span>
                        </div>
                        <Progress value={hpPercentage} className="h-4 [&>div]:bg-destructive" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export function BattleSimulation({ 
    personaje, 
    equipmentBonuses,
    onClassChange, 
    onLearnSkill, 
    onUpgradeSkill, 
    onDowngradeSkill, 
    onForgetSkill, 
    onEquipSkill, 
    onUnequipSkill,
    onAttributeIncrease,
    onResetAttributes,
    onSaveBuild,
    onLoadBuild,
    onEquipItem,
    onUnequipItem,
    onCheatGiveSet,
}: { 
    personaje: Personaje;
    equipmentBonuses: EquipmentBonuses;
    onClassChange: (codex: EquipmentItem) => void;
    onLearnSkill: (skill: Habilidad, choiceLevel: number) => void;
    onUpgradeSkill: (skillId: string) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string, choiceLevel: number) => void;
    onEquipSkill: (skill: HabilidadAprendida, slot: number) => void;
    onUnequipSkill: (slotIndex: number) => void;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
    onEquipItem: (item: EquipmentItem) => void;
    onUnequipItem: (slot: keyof Personaje['equipo']) => void;
    onCheatGiveSet: () => void;
}) {

    if (!personaje) {
        return null; 
    }

    const allPlayerCodex = Array.from(new Map([
        ...personaje.inventario.equipamiento.filter(i => i.type === 'codex'),
        ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])
    ].map(item => [item.id, item])).values());

    return (
        <div className="w-full max-w-7xl mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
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
                        <CardContent className="h-[400px] flex items-center justify-between p-6 gap-6">
                            <div className="w-1/3">
                                <PlayerStatusCard personaje={personaje} />
                            </div>

                            <p className="text-muted-foreground text-4xl font-bold">VS</p>

                            <div className="w-1/3">
                                <EnemyStatusCard enemy={INFERNAL_DRAGON_DUMMY} />
                            </div>

                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-4 space-y-6">
                    <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="text-primary" />
                                Santuario de Almas
                            </CardTitle>
                            <CardDescription>
                                Selecciona el alma que poseerá al Maniquí en esta simulación.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-2">
                            {allPlayerCodex.map(codex => (
                                <Button
                                    key={codex.id}
                                    variant={personaje.equipo.codex?.id === codex.id ? 'default' : 'outline'}
                                    onClick={() => onClassChange(codex)}
                                    className="w-full justify-start text-left h-auto py-2"
                                >
                                    {personaje.equipo.codex?.id === codex.id && <Check className="mr-2" />}
                                    <div>
                                        <p className="font-bold">{codex.nombre.replace('(Prueba)', '').trim()}</p>
                                        {'stats' in codex && <p className="text-xs text-muted-foreground">{codex.stats.info}</p>}
                                    </div>
                                </Button>
                            ))}
                        </CardContent>
                    </Card>
                    <AttributeManager 
                        personaje={personaje}
                        equipmentBonuses={equipmentBonuses}
                        onAttributeIncrease={onAttributeIncrease}
                        onResetAttributes={onResetAttributes}
                        onSaveBuild={onSaveBuild}
                        onLoadBuild={onLoadBuild}
                    />
                </div>
            </div>
            <Separator />
            <SimulationArmory 
                personaje={personaje} 
                onEquipItem={onEquipItem} 
                onUnequipItem={onUnequipItem}
                onCheatGiveSet={onCheatGiveSet}
            />
            <Separator />
             <SkillAcademy 
                personaje={personaje}
                onClassChange={onClassChange} 
                onLearnSkill={onLearnSkill} 
                onUpgradeSkill={onUpgradeSkill}
                onDowngradeSkill={onDowngradeSkill}
                onForgetSkill={onForgetSkill}
                onEquipSkill={onEquipSkill}
                onUnequipSkill={onUnequipSkill}
                onViewChange={() => {}} // No-op, ya estamos en la vista correcta
            />
        </div>
    );
}
    
