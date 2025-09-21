
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen, Check } from 'lucide-react';
import { ALL_TEST_CODEX } from '@/lib/data/test/codex_test';
import { Button } from './ui/button';
import { useState } from 'react';
import type { EquipmentItem } from '@/lib/types';

export function BattleSimulation() {
    const [selectedSoul, setSelectedSoul] = useState<EquipmentItem | null>(ALL_TEST_CODEX[0]);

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
                    <CardContent className="flex flex-col gap-2">
                        {ALL_TEST_CODEX.map(codex => (
                            <Button
                                key={codex.id}
                                variant={selectedSoul?.id === codex.id ? 'default' : 'outline'}
                                onClick={() => setSelectedSoul(codex)}
                                className="w-full justify-start text-left h-auto py-2"
                            >
                                {selectedSoul?.id === codex.id && <Check className="mr-2" />}
                                <div>
                                    <p className="font-bold">{codex.nombre.replace('(Prueba)', '').trim()}</p>
                                    <p className="text-xs text-muted-foreground">{codex.stats.info}</p>
                                </div>
                            </Button>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
