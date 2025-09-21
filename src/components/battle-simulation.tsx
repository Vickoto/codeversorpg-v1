

'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen, UserCheck, PlusCircle, RotateCcw, Save, Download, Ghost, ArrowLeft, Check, Backpack } from 'lucide-react';
import { Button } from './ui/button';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, AttributeBuildPreset, EquipmentBonuses, Enemy, BattleLogEntry, Zone, InventoryItem } from '@/lib/types';
import { PlayerStatusCard } from './player-status-card';
import { Separator } from './ui/separator';
import { SkillAcademy } from './skill-academy';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';
import Image from 'next/image';
import { Progress } from './ui/progress';
import { CharacterStatusModal } from './character-status-modal';
import { SimulationArmory } from './simulation-armory';
import { attributeIcons } from '@/lib/icons';
import Link from 'next/link';
import { BattleArena } from './battle-arena';
import { AnimatePresence, motion } from 'framer-motion';
import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';


const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];

function AttributeManager({ personaje, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos'], amount: number) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) {
    const [pointsToAdd, setPointsToAdd] = useState<Record<keyof Personaje['atributos'], number>>(
      Object.fromEntries(atributosCanónicos.map(attr => [attr, 1])) as Record<keyof Personaje['atributos'], number>
    );

    const handlePointChange = (attr: keyof Personaje['atributos'], value: string) => {
        const amount = parseInt(value, 10);
        if (!isNaN(amount) && amount > 0) {
            setPointsToAdd(prev => ({ ...prev, [attr]: amount }));
        }
    };
    
    return (
        <Card className='bg-secondary/30 h-full'>
            <CardHeader>
                <CardTitle>Atributos Primarios</CardTitle>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-2'>
                    <CardDescription>Puntos: {personaje.puntosDisponibles}</CardDescription>
                    <TooltipProvider>
                        <div className="flex gap-2">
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
                        </div>
                    </TooltipProvider>
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                {atributosCanónicos.map((attr) => (
                    <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-background/50">
                        <span className="font-semibold capitalize flex items-center gap-2">
                            {attributeIcons[attr]}
                            {attr}
                        </span>
                        <div className="flex items-center gap-2">
                            <span className="text-primary font-bold text-lg w-8 text-center">
                                {personaje.atributos[attr] || 0}
                            </span>
                             <Input 
                                type="number" 
                                min="1"
                                value={pointsToAdd[attr]}
                                onChange={(e) => handlePointChange(attr, e.target.value)}
                                className="w-16 h-7 text-center"
                            />
                            <Button size="icon" className="size-7" disabled={personaje.puntosDisponibles < pointsToAdd[attr]} onClick={() => onAttributeIncrease(attr, pointsToAdd[attr])}>
                                <PlusCircle className="size-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}


function EnemyStatusCard({ enemy }: { enemy: Enemy | null }) {
    if (!enemy) return null;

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
    selectedEnemy,
    equipmentBonuses,
    onClassChange, 
    onEnemySoulChange,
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
    onStartBattle,
    battleState,
    onPlayerAttack,
    onUseItem,
    onFlee,
    onRestartBattle,
    onReturnToPreparation,
}: { 
    personaje: Personaje;
    selectedEnemy: Enemy | null;
    equipmentBonuses: EquipmentBonuses;
    onClassChange: (codex: EquipmentItem) => void;
    onEnemySoulChange: (soulKey: string) => void;
    onLearnSkill: (skill: Habilidad, choiceLevel: number) => void;
    onUpgradeSkill: (skillId: string, amount: number) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string, choiceLevel: number) => void;
    onEquipSkill: (skill: HabilidadAprendida, slot: number) => void;
    onUnequipSkill: (slotIndex: number) => void;
    onAttributeIncrease: (attr: keyof Personaje['atributos'], amount: number) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
    onEquipItem: (item: EquipmentItem) => void;
    onUnequipItem: (slot: keyof Personaje['equipo']) => void;
    onCheatGiveSet: (set: EquipmentItem[]) => void;
    onStartBattle: () => void;
    battleState: {
        isActive: boolean;
        playerSnapshot: Personaje | null;
        enemySnapshot: Enemy | null;
        zone: Zone | null;
        battleLog: BattleLogEntry[];
        winner: 'player' | 'enemy' | null;
        isPlayerTurn: boolean;
    };
    onPlayerAttack: (skillId?: string) => void;
    onUseItem: (item: InventoryItem) => void;
    onFlee: () => void;
    onRestartBattle: () => void;
    onReturnToPreparation: () => void;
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
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div className="text-center flex-grow">
                            <CardTitle className="text-4xl font-bold text-glow-primary flex items-center justify-center gap-4">
                                <Swords className="size-10" />
                                Arena de Simulación de Combate
                            </CardTitle>
                            <CardDescription className="text-lg">
                                Un crisol para probar la sinergia entre almas y acero.
                            </CardDescription>
                        </div>
                        <Link href="/" passHref>
                            <Button variant="outline"><ArrowLeft className="mr-2"/>Volver a la Realidad</Button>
                        </Link>
                    </div>
                </CardHeader>
                <CardContent className="h-[400px] flex items-center justify-between p-6 gap-6">
                    <div className="w-1/3">
                        <PlayerStatusCard personaje={personaje} />
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        <p className="text-muted-foreground text-4xl font-bold">VS</p>
                        <Button onClick={onStartBattle}>
                            <Swords className="mr-2" />
                            ¡A Luchar!
                        </Button>
                    </div>

                    <div className="w-1/3">
                        <EnemyStatusCard enemy={selectedEnemy} />
                    </div>

                </CardContent>
            </Card>

            <AnimatePresence>
                {battleState.isActive && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -50, height: 0 }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                    >
                        <Separator className="my-8" />
                        <BattleArena 
                            personaje={battleState.playerSnapshot!}
                            enemy={battleState.enemySnapshot!}
                            zone={battleState.zone!}
                            isPlayerTurn={battleState.isPlayerTurn}
                            battleLog={battleState.battleLog}
                            winner={battleState.winner}
                            onPlayerAttack={onPlayerAttack}
                            onUseItem={onUseItem}
                            onFlee={onFlee}
                            onReturnToHub={onReturnToPreparation}
                            onRestartBattle={onRestartBattle}
                       />
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BookOpen className="text-primary" />Santuario de Almas (Héroe)</CardTitle>
                            <CardDescription>
                                Selecciona el alma que poseerá al Maniquí del Héroe.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-2">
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
                </div>
                 <div className="lg:col-span-4">
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Ghost className="text-destructive" />Bolsa de Almas (Monstruo)</CardTitle>
                            <CardDescription>
                                Invoca un adversario para la simulación.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-2">
                            <Button variant={selectedEnemy?.id === GOBLIN_DUMMY.id ? 'destructive' : 'outline'} onClick={() => onEnemySoulChange('goblin')}>Goblin</Button>
                            <Button variant={selectedEnemy?.id === INFERNAL_DRAGON_DUMMY.id ? 'destructive' : 'outline'} onClick={() => onEnemySoulChange('dragon')}>Dragón</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AttributeManager 
                    personaje={personaje}
                    onAttributeIncrease={onAttributeIncrease}
                    onResetAttributes={onResetAttributes}
                    onSaveBuild={onSaveBuild}
                    onLoadBuild={onLoadBuild}
                />
                <CharacterStatusModal personaje={personaje} equipmentBonuses={equipmentBonuses} />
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
                equipmentBonuses={equipmentBonuses}
                onClassChange={onClassChange} 
                onLearnSkill={onLearnSkill} 
                onUpgradeSkill={onUpgradeSkill}
                onDowngradeSkill={onDowngradeSkill}
                onEquipSkill={onEquipSkill}
                onForgetSkill={onForgetSkill}
                onUnequipSkill={onUnequipSkill}
                onViewChange={() => {}} // No-op, ya estamos en la vista correcta
            />
        </div>
    );
}
