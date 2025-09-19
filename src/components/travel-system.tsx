

'use client';

import type { Personaje, Zone, InventoryItem } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Footprints, Forward, Swords, Skull, Sparkles, Gift } from 'lucide-react';
import { Progress } from './ui/progress';
import { PlayerStatusCard } from './player-status-card';
import { Separator } from './ui/separator';

const ConsumableBelt = ({ items, onUseItem }: { items: InventoryItem[], onUseItem: (item: InventoryItem) => void }) => {
    if (items.length === 0) {
        return (
            <p className="text-sm text-muted-foreground text-center">No tienes consumibles.</p>
        )
    }

    return (
        <div className='space-y-2'>
            {items.map(item => (
                 <div key={item.id} className="flex justify-between items-center p-2 rounded-md bg-secondary/30">
                    <div>
                        <p className="font-semibold">{item.nombre} (x{item.cantidad})</p>
                    </div>
                    <Button size="sm" onClick={() => onUseItem(item)}>
                        <Sparkles className="mr-2"/> Usar
                    </Button>
                </div>
            ))}
        </div>
    )
}

type TravelSystemProps = {
    personaje: Personaje;
    zone: Zone;
    steps: number;
    onAdvance: () => void;
    onUseItem: (item: InventoryItem) => void;
    onAddTestItems: () => void;
};

export function TravelSystem({ personaje, zone, steps, onAdvance, onUseItem, onAddTestItems }: TravelSystemProps) {
    const progressPercentage = (steps / zone.stepsRequired) * 100;

    const healingConsumables = personaje.inventario.consumibles.filter(item => item.id.includes('hp-potion'));

    return (
        <Card className="w-full max-w-2xl bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                <CardTitle className="text-3xl text-glow-primary">{zone.nombre}</CardTitle>
                <CardDescription>{zone.descripcion}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="text-center">
                    <p className="text-sm text-muted-foreground">Progreso</p>
                    <div className="relative mt-2">
                        <Progress value={progressPercentage} className="h-6" />
                        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white mix-blend-difference">
                            {steps} / {zone.stepsRequired} pasos
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                        <p className="text-sm text-muted-foreground">Tu Tirada</p>
                        <p className="text-2xl font-bold">1d3</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Bono Pasos</p>
                        <p className="text-2xl font-bold">+{personaje.statsDerivadas.pasos > 1 ? personaje.statsDerivadas.pasos -1 : 0}</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Enemigos</p>
                        <div className="flex justify-center gap-2 items-center">
                           <Swords className="size-6"/>
                           <Skull className="size-8 text-destructive"/>
                        </div>
                    </div>
                </div>
                <Separator/>
                <PlayerStatusCard personaje={personaje} />
                 <div>
                    <h4 className="font-bold text-center mb-2">Cinturón de Consumibles</h4>
                    <ConsumableBelt items={healingConsumables} onUseItem={onUseItem} />
                    {healingConsumables.length === 0 && (
                        <Button variant="secondary" size="sm" className="w-full mt-2" onClick={onAddTestItems}>
                            <Gift className="mr-2"/>
                            Añadir Pociones de Prueba
                        </Button>
                    )}
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={onAdvance}>
                    <Forward className="mr-2" />
                    Avanzar
                </Button>
            </CardFooter>
        </Card>
    );
}
