
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords } from 'lucide-react';

export function BattleSimulation() {
    return (
        <div className="w-full max-w-7xl mx-auto">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold text-glow-primary flex items-center justify-center gap-4">
                        <Swords className="size-10" />
                        Arena de Simulación de Combate
                    </CardTitle>
                    <CardDescription className="text-lg">
                        Un lienzo en blanco para forjar el sistema de batalla perfecto.
                    </CardDescription>
                </CardHeader>
                <CardContent className="h-96 flex items-center justify-center border-2 border-dashed border-secondary m-6 rounded-lg">
                    <p className="text-muted-foreground text-xl">Esperando instrucciones del Arquitecto...</p>
                </CardContent>
            </Card>
        </div>
    );
}
