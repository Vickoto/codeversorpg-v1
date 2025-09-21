
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen } from 'lucide-react';

export function BattleSimulation() {
    return (
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full">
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
            <div className="lg:col-span-1">
                <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen className="text-primary" />
                            Santuario de Almas
                        </CardTitle>
                        <CardDescription>
                            Selecciona el alma que poseerá al Maniquí en esta simulación.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* El espacio para las almas está listo. */}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
