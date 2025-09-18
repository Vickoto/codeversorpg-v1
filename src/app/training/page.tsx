'use client';

import { EncounterGenerator } from '@/components/encounter-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Bot } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { GenerateChallangeMoodOutput } from '@/ai/schemas';

export default function TrainingPage() {
    const router = useRouter();

    const handleEncounterGenerated = (encounterData: GenerateChallangeMoodOutput) => {
        // La IA responde con características, nosotros construimos el objeto Enemigo completo.
        const enemyMaxHp = 50 + encounterData.specialCharacteristics.length * 10;
        const newEnemy = {
          ...encounterData,
          id: crypto.randomUUID(), // ID único para esta instancia de batalla
          name: encounterData.enemyType,
          hp: enemyMaxHp,
          maxHp: enemyMaxHp,
          avatarUrl: `https://picsum.photos/seed/${encodeURIComponent(encounterData.enemyType)}/400/400`,
          imageHint: "robot monster", // Placeholder, podría venir de la IA en el futuro
        };
        
        // Estado inicial de la batalla
        const battleState = {
            enemy: newEnemy,
            winner: null,
            battleLog: [{ id: crypto.randomUUID(), message: `¡Un ${newEnemy.enemyType} (${newEnemy.enemyMood}) salvaje apareció!` }],
        };

        // Guardamos todo en sessionStorage para que la página /battle pueda leerlo
        sessionStorage.setItem('trainingBattleState', JSON.stringify(battleState));
        sessionStorage.removeItem('trainingPersonaje'); // Limpiamos datos de personaje de simulaciones anteriores
        
        // Redirigimos a la página de batalla
        router.push('/battle');
    };

    return (
        <div className="container mx-auto flex justify-center items-center h-full">
            <Card className="w-full max-w-md bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader>
                    <CardTitle className="text-3xl text-glow-primary">Arena de Entrenamiento</CardTitle>
                    <CardDescription>
                        Invoca un enemigo de simulación para poner a prueba tus habilidades y equipamiento. Tu progreso en la simulación se borrará al cerrar la pestaña.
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
                    <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
                </CardContent>
            </Card>
        </div>
    );
}
