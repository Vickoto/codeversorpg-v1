
'use client';

import { EncounterGenerator } from '@/components/encounter-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Bot, Package, Swords } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { GenerateChallangeMoodOutput } from '@/ai/schemas';
import { Button } from '@/components/ui/button';
import { NOVICE_DAGGER, NoviceGear } from '@/lib/data/items/equipment';
import type { BattleResult } from '@/lib/types';


export default function TrainingPage() {
    const router = useRouter();

    const handleEncounterGenerated = (encounterData: GenerateChallangeMoodOutput) => {
        const enemyMaxHp = 50 + encounterData.specialCharacteristics.length * 10;
        const newEnemy = {
          ...encounterData,
          id: crypto.randomUUID(),
          name: encounterData.enemyType,
          hp: enemyMaxHp,
          maxHp: enemyMaxHp,
          avatarUrl: `https://picsum.photos/seed/${encodeURIComponent(encounterData.enemyType)}/400/400`,
          imageHint: "robot monster",
          battleRewards: { // Botín para enemigos de IA
            xpGained: 50,
            codexGained: 20,
            loot: [
                {...NOVICE_DAGGER}, // Aseguramos que la daga de IA también tenga el ID correcto
            ]
          }
        };
        
        const battleState = {
            enemy: newEnemy,
            winner: null,
            battleLog: [{ id: crypto.randomUUID(), message: `¡Un ${newEnemy.enemyType} (${newEnemy.enemyMood}) salvaje apareció!` }],
            isPlayerTurn: true,
        };

        sessionStorage.setItem('trainingBattleState', JSON.stringify(battleState));
        sessionStorage.removeItem('trainingPersonaje'); 
        
        router.push('/battle');
    };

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
                    {...NOVICE_DAGGER}, // Un duplicado explícito
                    {...NOVICE_DAGGER}, // Otro duplicado explícito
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
                        Selecciona un método para iniciar una simulación de combate.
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
                        <p className='text-sm text-center text-muted-foreground'>Opción 1: Generación por IA</p>
                        <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
                    </div>

                     <div className='space-y-2'>
                        <p className='text-sm text-center text-muted-foreground'>Opción 2: Prueba de Botín</p>
                        <Button onClick={handleSummonLootPinata} className='w-full' variant='outline'>
                            <Package className='mr-2'/>
                            Invocar Maniquí de Botín
                        </Button>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
