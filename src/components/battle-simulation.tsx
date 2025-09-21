

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen, Check, UserCheck, PlusCircle, RotateCcw, Save, Download } from 'lucide-react';
import { Button } from './ui/button';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida } from '@/lib/types';
import { PlayerStatusCard } from './player-status-card';
import { Separator } from './ui/separator';
import { SkillAcademy } from './skill-academy';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';

const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];

function AttributeManager({ personaje, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) {
    return (
        <Card className='bg-secondary/30'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><UserCheck /> Atributos</CardTitle>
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

export function BattleSimulation({ 
    personaje, 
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
}: { 
    personaje: Personaje;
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
                        <CardContent className="h-96 flex items-center justify-between p-6 gap-6">
                            <div className="w-1/3">
                                <PlayerStatusCard personaje={personaje} />
                            </div>

                            <p className="text-muted-foreground text-4xl font-bold">VS</p>

                            <div className="w-1/3 h-full flex items-center justify-center border-2 border-dashed border-destructive/50 rounded-lg">
                                <p className="text-muted-foreground">Oponente...</p>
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
                        onAttributeIncrease={onAttributeIncrease}
                        onResetAttributes={onResetAttributes}
                        onSaveBuild={onSaveBuild}
                        onLoadBuild={onLoadBuild}
                    />
                </div>
            </div>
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
