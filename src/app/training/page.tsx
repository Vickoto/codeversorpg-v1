
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Bot, Package } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { NoviceGear } from '@/lib/data/items/equipment';

export default function TrainingPage() {
    const router = useRouter();

    const handleSummonLootPinata = () => {
        const lootPinata = {
            id: 'loot-pinata-01',
            name: 'Maniquí de Botín',
            enemyType: 'Maniquí de Botín',
            enemyMood: 'Inerte',
            specialCharacteristics: ['Suelta mucho botín al ser derrotado.'],
            suggestedStrategy: 'Golpéalo hasta que se rompa.',
            hp: 1,
            maxHp: 1,
            avatarUrl: `https://picsum.photos/seed/loot-pinata/400/400`,
            imageHint: "training dummy",
            battleRewards: {
                xpGained: 1,
                codexGained: 1,
                loot: [
                    ...NoviceGear, // Todo el equipo de novato
                    ...NoviceGear, // Duplicados intencionales para probar el saneamiento
                ]
            }
        };

        const battleState = {
            enemy: lootPinata,
            winner: null,
            battleLog: [{ id: crypto.randomUUID(), message: `¡Has invocado un ${lootPinata.name}!` }],
            isPlayerTurn: true,
        };

        sessionStorage.setItem('trainingBattleState', JSON.stringify(battleState));
        sessionStorage.removeItem('trainingPersonaje');
        router.push('/battle');
    };


    return (
        <div className="container mx-auto flex justify-center items-center h-full">
            <Card className="w-full max-w-md bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader>
                    <CardTitle className="text-3xl text-glow-primary">Arena de Entrenamiento</CardTitle>
                    <CardDescription>
                        Prepara una simulación de combate para probar el sistema de botín.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <Alert className="border-primary/50 bg-primary/10">
                        <Bot className="h-4 w-4" />
                        <AlertTitle>Modo de Simulación</AlertTitle>
                        <AlertDescription>
                        El estado de la batalla y el personaje de entrenamiento son temporales.
                        </AlertDescription>
                    </Alert>

                     <div className='space-y-2'>
                        <p className='text-sm text-center text-muted-foreground'>Invoca un maniquí para obtener un botín de prueba.</p>
                        <Button onClick={handleSummonLootPinata} className='w-full' variant='default' size='lg'>
                            <Package className='mr-2'/>
                            Invocar Maniquí de Botín
                        </Button>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
