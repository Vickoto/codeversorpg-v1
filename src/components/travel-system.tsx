

'use client';

import type { Personaje, Zone } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Footprints, Forward, Swords, Skull } from 'lucide-react';
import { Progress } from './ui/progress';

type TravelSystemProps = {
    personaje: Personaje;
    zone: Zone;
    steps: number;
    onAdvance: () => void;
};

export function TravelSystem({ personaje, zone, steps, onAdvance }: TravelSystemProps) {
    const progressPercentage = (steps / zone.stepsRequired) * 100;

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
