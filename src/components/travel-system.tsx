

'use client';

import { useState, useEffect } from 'react';
import type { Personaje, Zone } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Footprints, Forward, Swords, Skull } from 'lucide-react';
import { Progress } from './ui/progress';
import { useNotification } from '@/hooks/useNotification';
import { useRouter } from 'next/navigation';

type TravelSystemProps = {
    personaje: Personaje;
    zone: Zone;
    onEncounter: (enemyId: string) => void;
};

export function TravelSystem({ personaje, zone, onEncounter }: TravelSystemProps) {
    const [steps, setSteps] = useState(0);
    const { notify } = useNotification();
    const router = useRouter();

    useEffect(() => {
        const savedProgress = sessionStorage.getItem('travelProgress');
        if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            if (progress.zoneId === zone.id) {
                setSteps(progress.steps);
            }
        }
    }, [zone.id]);

    useEffect(() => {
        const progress = { zoneId: zone.id, steps };
        sessionStorage.setItem('travelProgress', JSON.stringify(progress));
    }, [steps, zone.id]);

    const handleAdvance = () => {
        const diceRoll = Math.floor(Math.random() * 3) + 1;
        const bonusSteps = personaje.statsDerivadas.pasos > 1 ? personaje.statsDerivadas.pasos -1 : 0;
        const totalSteps = diceRoll + bonusSteps;
        const newTotal = steps + totalSteps;

        notify({
            title: "Tirada de Avance",
            description: `Has sacado un ${diceRoll} ${bonusSteps > 0 ? `+ ${bonusSteps} de bono` : ''}. Avanzas ${totalSteps} pasos.`,
        });

        if (newTotal >= zone.stepsRequired) {
            setSteps(zone.stepsRequired);
            notify({
                title: "¡Destino Alcanzado!",
                description: `Has cruzado los ${zone.nombre}. ¡Prepárate para el desafío final!`,
            });
            setTimeout(() => onEncounter(zone.boss.id), 1000);
        } else {
            setSteps(newTotal);
             notify({
                title: "¡Amenaza a la Vista!",
                description: `Un monstruo te corta el paso.`,
                variant: 'destructive',
            });
            const randomMonster = zone.monsters[Math.floor(Math.random() * zone.monsters.length)];
            setTimeout(() => onEncounter(randomMonster.id), 1000);
        }
    };
    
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
                <Button className="w-full" onClick={handleAdvance}>
                    <Forward className="mr-2" />
                    Avanzar
                </Button>
            </CardFooter>
        </Card>
    );
}
