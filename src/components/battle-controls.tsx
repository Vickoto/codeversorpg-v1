
'use client';

import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Swords, Shield, Backpack, Zap } from 'lucide-react';
import type { Personaje } from '@/lib/types';

type BattleControlsProps = {
    player: Personaje;
    onAttack: () => void;
};

export function BattleControls({ player, onAttack }: BattleControlsProps) {

    return (
        <Card className="bg-black/40 backdrop-blur-md border-white/10">
            <CardContent className="p-4 grid grid-cols-3 gap-4">
                {/* Log de Combate */}
                <div className="col-span-1 bg-black/50 rounded-md p-4 text-sm h-48 overflow-y-auto">
                    <p>El combate ha comenzado...</p>
                </div>
                
                {/* Estado del Jugador y Acciones */}
                <div className="col-span-2 grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                        {/* Aquí podrían ir las barras de HP/Maná del grupo */}
                        <p className="font-bold text-lg">{player.nombre}</p>
                        <p>HP: {player.statsDerivadas.hpActual} / {player.statsDerivadas.hpMax}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                         <Button onClick={onAttack} className="h-full">
                            <Swords className="mr-2"/> Atacar
                        </Button>
                         <Button variant="secondary" className="h-full" disabled>
                            <Zap className="mr-2"/> Habilidades
                        </Button>
                         <Button variant="secondary" className="h-full" disabled>
                            <Backpack className="mr-2"/> Objetos
                        </Button>
                         <Button variant="secondary" className="h-full" disabled>
                            <Shield className="mr-2"/> Defender
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
