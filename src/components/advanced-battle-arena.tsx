
'use client';

import type { Personaje, Enemy } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Swords } from 'lucide-react';

type AdvancedBattleArenaProps = {
    personaje: Personaje;
    onStartBattle: (enemy: Enemy) => void;
    onViewChange: (view: 'class-builder' | 'skill-academy') => void;
};

export function AdvancedBattleArena({ personaje, onStartBattle, onViewChange }: AdvancedBattleArenaProps) {
    
    return (
        <div className="w-full max-w-5xl mx-auto">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader>
                    <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><Swords /> Arena de Combate Avanzada</CardTitle>
                    <CardDescription>
                        Esta funcionalidad ha sido purgada temporalmente para una reconstrucción.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-muted-foreground p-8">El sistema de batalla está siendo reforjado desde cero para asegurar la máxima estabilidad y coherencia lógica.</p>
                </CardContent>
            </Card>
        </div>
    );
}
