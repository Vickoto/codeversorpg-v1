
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { ArrowLeft, CheckCircle, Hammer, XCircle } from 'lucide-react';
import { CAPTAIN_VALERIUS as npc } from '@/lib/data/npcs/capital/valerius';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from '@/lib/data/items/mission';
import { CODEX_DEL_GUERRERO } from '@/lib/data/items/equipment';
import type { Personaje, EquipmentItem } from '@/lib/types';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Bot } from 'lucide-react';

const requiredItems = [
    { ...NUCLEO_GOLEM, cantidad: 5 },
    { ...FRAGMENTO_ALMA_ACERO, cantidad: 1 },
];

type QuestTurnInDialogProps = {
    personaje: Personaje;
    onTurnIn: (itemsToTurnIn: { id: string, cantidad: number }[], rewardItem: EquipmentItem) => void;
    isTrainingMode?: boolean;
};

export function QuestTurnInDialog({ personaje, onTurnIn, isTrainingMode = false }: QuestTurnInDialogProps) {
    const { toast } = useToast();

    const checkHasMaterials = () => {
        return requiredItems.every(reqItem => {
            const playerItem = personaje.inventario.materiales.find(pItem => pItem.id === reqItem.id);
            return playerItem && playerItem.cantidad >= reqItem.cantidad;
        });
    };

    const handleTurnIn = () => {
        const hasMaterials = checkHasMaterials();
        if (hasMaterials) {
            onTurnIn(requiredItems, CODEX_DEL_GUERRERO);
        } else {
            toast({
                variant: 'destructive',
                title: 'Materiales Insuficientes',
                description: 'No tienes todos los materiales necesarios para completar la forja.',
            });
        }
    };
    
    const handleAddMaterials = () => {
        onTurnIn([], {} as any); // Esto es un hack para usar la lógica de onTurnIn para añadir items
    }

    return (
        <div className="w-full max-w-4xl">
             {isTrainingMode && (
                <Alert className="mb-4 border-primary/50 bg-primary/10">
                    <Bot className="h-4 w-4" />
                    <AlertTitle>Modo Simulación Activo</AlertTitle>
                    <AlertDescription>
                        Estás en la Forja de Simulación. Los cambios afectarán solo a tu personaje de entrenamiento.
                    </AlertDescription>
                </Alert>
            )}
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Image src={npc.avatarUrl} alt={npc.name} width={80} height={80} className="rounded-full border-2 border-primary" data-ai-hint={npc.imageHint} />
                    <div>
                        <CardTitle className="text-2xl text-glow-primary">{npc.name}</CardTitle>
                        <CardDescription>Maestro de Armas de la Capital</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-lg min-h-[50px]">"Has vuelto, novato. ¿Traes las pruebas de tu temple? Veamos si eres digno de la Senda del Acero."</p>

                    <Card className='bg-secondary/30'>
                        <CardHeader>
                            <CardTitle>Materiales Requeridos</CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-3'>
                            {requiredItems.map(reqItem => {
                                const playerItem = personaje.inventario.materiales.find(pItem => pItem.id === reqItem.id);
                                const possessed = playerItem ? playerItem.cantidad : 0;
                                const hasEnough = possessed >= reqItem.cantidad;
                                return (
                                    <div key={reqItem.id} className='flex justify-between items-center p-2 rounded-md bg-background/30'>
                                        <span className='font-semibold'>{reqItem.nombre}</span>
                                        <div className='flex items-center gap-2'>
                                            <Badge variant={hasEnough ? 'default' : 'destructive'}>
                                                {possessed} / {reqItem.cantidad}
                                            </Badge>
                                            {hasEnough ? <CheckCircle className='text-green-500'/> : <XCircle className='text-destructive'/>}
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>

                </CardContent>
                <CardFooter className="flex flex-col items-stretch gap-2">
                    <Button onClick={handleTurnIn} disabled={!checkHasMaterials()}>
                        <Hammer className="mr-2" />
                        Forjar el Codex del Guerrero
                    </Button>
                    {isTrainingMode && !checkHasMaterials() && (
                         <Button onClick={handleAddMaterials} variant="secondary">Añadir Materiales de Prueba</Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
