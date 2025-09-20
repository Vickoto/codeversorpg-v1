
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { ArrowLeft, CheckCircle, Hammer, XCircle, Gift } from 'lucide-react';
import { CAPTAIN_VALERIUS as npc } from '@/lib/data/npcs/capital/valerius';
import { 
    FRAGMENTO_MEDALLA_CAMPO,
    FRAGMENTO_MEDALLA_BOSQUE,
    FRAGMENTO_MEDALLA_CUEVA,
    FRAGMENTO_MEDALLA_MONTANA,
    CORAZON_DEL_COMPILADOR,
    LLAVE_CAPITULO_1
} from '@/lib/data/items/mission';
import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Bot } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';

const requiredItems: InventoryItem[] = [
    { ...FRAGMENTO_MEDALLA_CAMPO, cantidad: 1 },
    { ...FRAGMENTO_MEDALLA_BOSQUE, cantidad: 1 },
    { ...FRAGMENTO_MEDALLA_CUEVA, cantidad: 1 },
    { ...FRAGMENTO_MEDALLA_MONTANA, cantidad: 1 },
    { ...CORAZON_DEL_COMPILADOR, cantidad: 1},
];

const rewardItem = LLAVE_CAPITULO_1;

type QuestTurnInDialogProps = {
    personaje: Personaje;
    onTurnIn: (itemsToTurnIn: InventoryItem[], rewardItem: InventoryItem) => void;
    onAddTestItems: () => void;
    isTrainingMode?: boolean;
};

export function QuestTurnInDialog({ personaje, onTurnIn, onAddTestItems, isTrainingMode = false }: QuestTurnInDialogProps) {
    const { notify } = useNotification();

    const checkHasMaterials = () => {
        return requiredItems.every(reqItem => {
            const playerItem = personaje.inventario.objetosClave.find(pItem => pItem.id === reqItem.id);
            return playerItem && playerItem.cantidad >= reqItem.cantidad;
        });
    };

    const handleTurnIn = () => {
        const hasMaterials = checkHasMaterials();
        if (hasMaterials) {
            onTurnIn(requiredItems, rewardItem);
        } else {
            notify({
                variant: 'destructive',
                title: 'Materiales Insuficientes',
                description: 'No tienes todos los componentes para la forja.',
            });
        }
    };

    return (
        <div className="w-full">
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
                    <p className="text-lg min-h-[50px]">"Ah, el héroe regresa. Veo que has conquistado las tierras del Prólogo. Para avanzar, debes unir los ecos de tus victorias. Forja la llave que abrirá el siguiente capítulo."</p>

                    <Card className='bg-secondary/30'>
                        <CardHeader>
                            <CardTitle>Materiales para la Llave del Capítulo</CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-3'>
                            {requiredItems.map(reqItem => {
                                const playerItem = personaje.inventario.objetosClave.find(pItem => pItem.id === reqItem.id);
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
                        Forjar la Llave del Capítulo 1
                    </Button>
                    {isTrainingMode && (
                         <Button onClick={onAddTestItems} variant="secondary">
                            <Gift className='mr-2'/>
                            Añadir Materiales de Prueba
                         </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
