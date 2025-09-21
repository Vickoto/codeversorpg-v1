

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen, Check } from 'lucide-react';
import { Button } from './ui/button';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida } from '@/lib/types';
import { PlayerStatusCard } from './player-status-card';
import { Separator } from './ui/separator';
import { SkillAcademy } from './skill-academy';


export function BattleSimulation({ personaje, onClassChange, onLearnSkill, onUpgradeSkill, onDowngradeSkill, onForgetSkill, onEquipSkill, onUnequipSkill }: { 
    personaje: Personaje;
    onClassChange: (codex: EquipmentItem) => void;
    onLearnSkill: (skill: Habilidad, choiceLevel: number) => void;
    onUpgradeSkill: (skillId: string) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string, choiceLevel: number) => void;
    onEquipSkill: (skill: HabilidadAprendida, slot: number) => void;
    onUnequipSkill: (slotIndex: number) => void;
}) {

    if (!personaje) {
        return null; 
    }

    return (
        <div className="w-full max-w-7xl mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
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
                <div className="lg:col-span-1">
                    <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="text-primary" />
                                Santuario de Almas
                            </CardTitle>
                            <CardDescription>
                                Selecciona el alma que poseerá al Maniquí en esta simulación.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            {Array.from(new Map([...personaje.inventario.equipamiento.filter(i => i.type === 'codex'), ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])].map(item => [item.id, item])).values()).map(codex => (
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
