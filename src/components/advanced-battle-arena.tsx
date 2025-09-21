
'use client';

import type { Personaje, Enemy } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Swords, UserCheck } from 'lucide-react';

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
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div>
                            <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><Swords /> Arena de Combate Avanzada</CardTitle>
                            <CardDescription>
                                Un entorno de pruebas para validar la lógica de combate, clases y habilidades.
                            </CardDescription>
                        </div>
                        <Button variant="outline" className='shrink-0' onClick={() => onViewChange('class-builder')}><UserCheck className="mr-2"/> Volver al Banco de Clases</Button>
                     </div>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-muted-foreground p-8">Esta funcionalidad está en reconstrucción. Espera la directiva del Arquitecto.</p>
                </CardContent>
            </Card>
        </div>
    );
}
