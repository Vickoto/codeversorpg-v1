/**
 * @fileOverview El Panel de Selección de Objetivos (v7.0 - El Espejo de Vitalidad).
 * Ahora muestra las barras de vida y los nombres de los combatientes para una
 * selección de objetivos más clara y táctica.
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
        <div className="flex-grow bg-black rounded-md p-2 relative">
            <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onCancel}>
                <X className="h-4 w-4" />
            </Button>
            <Tabs defaultValue="enemies" className="w-full h-full flex flex-col">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="enemies" disabled={enemies.length === 0}>Enemigos</TabsTrigger>
                    <TabsTrigger value="allies" disabled={allies.length === 0}>Aliados</TabsTrigger>
                </TabsList>
                <div className="flex-grow min-h-0 mt-1">
                    <ScrollArea className="h-full pr-2">
                        <TabsContent value="enemies">
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                                {enemies.map(enemy => (
                                    <TargetListItem key={enemy.id} combatant={enemy} onSelect={onSelect} />
                                ))}
                            </div>
                        </TabsContent>
                        <TabsContent value="allies">
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                                {allies.map(ally => (
                                    <TargetListItem key={ally.userId} combatant={ally} onSelect={onSelect} />
                                ))}
                            </div>
                        </TabsContent>
                    </ScrollArea>
                </div>
            </Tabs>
        </div>
    );
}
