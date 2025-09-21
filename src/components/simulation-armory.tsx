
'use client';

import type { Personaje, EquipmentItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ALL_CLASS_SETS } from '@/lib/data/items/equipment/sets';
import { ScrollArea } from './ui/scroll-area';
import { Shield, Hammer, CircleOff } from 'lucide-react';

type SimulationArmoryProps = {
    personaje: Personaje;
    onEquipItem: (item: EquipmentItem) => void;
    onUnequipItem: (slot: keyof Personaje['equipo']) => void;
};

export function SimulationArmory({ personaje, onEquipItem, onUnequipItem }: SimulationArmoryProps) {
    const characterClass = personaje.clase.toLowerCase() as keyof typeof ALL_CLASS_SETS;
    const classSet = ALL_CLASS_SETS[characterClass] || [];

    const handleEquipSet = () => {
        classSet.forEach(item => onEquipItem(item));
    };
    
    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-glow-primary flex items-center gap-2">
                    <Shield /> Armería de Simulación
                </CardTitle>
                <CardDescription>
                    Equipa el conjunto legendario para la clase <span className="font-bold text-primary">{personaje.clase}</span>.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={handleEquipSet} className="w-full mb-4">
                    <Hammer className="mr-2" />
                    Equipar Set Completo
                </Button>
                <ScrollArea className="h-64 pr-4">
                    <div className="space-y-2">
                        {classSet.map(item => {
                            const isEquipped = Object.values(personaje.equipo).some(equipped => equipped && equipped.id === item.id);
                            return (
                                <div key={item.id} className="flex justify-between items-center p-2 rounded-md bg-secondary/30">
                                    <div>
                                        <p className="font-semibold">{item.nombre}</p>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {Object.entries(item.stats).map(([stat, value]) => (
                                                <Badge key={stat} variant="outline" className="text-xs">{stat}: {value}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                    {isEquipped ? (
                                        <Button size="sm" variant="destructive" onClick={() => onUnequipItem(item.type)}>
                                            <CircleOff className="mr-2" />
                                            Desequipar
                                        </Button>
                                    ) : (
                                        <Button size="sm" onClick={() => onEquipItem(item)}>
                                            Equipar
                                        </Button>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}
