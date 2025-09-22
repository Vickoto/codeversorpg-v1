/**
 * @fileOverview El Panel de Selección de Objetivos (v2.0).
 * Ahora con una altura compacta para no obstruir la vista de la arena.
 */
'use client';

import type { Personaje, Enemy } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type TargetSelectionProps = {
    allies: Personaje[];
    enemies: Enemy[];
    onSelect: (target: Personaje | Enemy) => void;
    onCancel: () => void;
};

const TargetListItem = ({ combatant, onSelect }: { combatant: Personaje | Enemy, onSelect: (target: Personaje | Enemy) => void }) => {
    const isPersonaje = 'userId' in combatant;
    const name = isPersonaje ? combatant.nombre : combatant.name;
    const hp = isPersonaje ? combatant.statsDerivadas.hpActual : combatant.hp;
    const maxHp = isPersonaje ? combatant.statsDerivadas.hpMax : combatant.maxHp;
    const hpPercentage = (hp / maxHp) * 100;

    return (
        <Button variant="ghost" className="w-full h-auto justify-start p-2" onClick={() => onSelect(combatant)}>
            <div className="flex-grow text-left">
                <p>{name}</p>
                <Progress value={hpPercentage} className="h-2 mt-1" />
                <p className="text-xs text-muted-foreground">{Math.ceil(hp)} / {maxHp}</p>
            </div>
        </Button>
    )
}

export function TargetSelection({ allies, enemies, onSelect, onCancel }: TargetSelectionProps) {
    return (
        <Card className="w-48 bg-black/50 backdrop-blur-sm border-white/20">
            <CardHeader className="p-2 relative">
                <CardTitle className="text-lg text-center">Seleccionar Objetivo</CardTitle>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={onCancel}>
                    <X className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="p-2">
                <Tabs defaultValue="enemies" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="enemies">Enemigos</TabsTrigger>
                        <TabsTrigger value="allies">Aliados</TabsTrigger>
                    </TabsList>
                    <ScrollArea className="h-[148px] mt-2">
                        <TabsContent value="enemies">
                            <div className="space-y-1">
                                {enemies.map(enemy => (
                                    <TargetListItem key={enemy.id} combatant={enemy} onSelect={onSelect} />
                                ))}
                            </div>
                        </TabsContent>
                        <TabsContent value="allies">
                            <div className="space-y-1">
                                {allies.map(ally => (
                                    <TargetListItem key={ally.userId} combatant={ally} onSelect={onSelect} />
                                ))}
                            </div>
                        </TabsContent>
                    </ScrollArea>
                </Tabs>
            </CardContent>
        </Card>
    );
}
