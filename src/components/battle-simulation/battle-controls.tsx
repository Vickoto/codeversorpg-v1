/**
 * @fileOverview Los Controles de Batalla (v2.0 - Re-forjados).
 * Sigue el diseño de la imagen de referencia.
 */
'use client';

import type { Personaje, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Swords, Shield, FlaskConical, CircleOff, Undo, Sparkles } from 'lucide-react';
import { ALL_NOVICE_SKILLS, ALL_WARRIOR_SKILLS, ALL_MAGE_SKILLS, ALL_PRIEST_SKILLS, ALL_RANGER_SKILLS, ALL_ASSASSIN_SKILLS } from '@/lib/data/skills';

const ALL_SKILLS_MAP = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].reduce((acc, s) => ({...acc, [s.id]: s}), {});


type BattleControlsProps = {
    personaje: Personaje;
    onAttack: (skillId?: string) => void;
    onDefend: () => void;
    onUseItem: (itemId: any) => void; // Cambiado a `any` temporalmente
    onFlee: () => void;
    isPlayerTurn: boolean;
    winner: 'player' | 'enemy' | null;
    onRestart: () => void;
};

export function BattleControls({ personaje, onAttack, onFlee, isPlayerTurn, winner, onRestart }: BattleControlsProps) {

    if (winner) {
        return (
             <div className="p-4 rounded-lg bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col justify-center items-center">
                <h3 className={`text-4xl font-bold mb-4 ${winner === 'player' ? 'text-green-400' : 'text-red-500'}`}>
                    {winner === 'player' ? '¡VICTORIA!' : 'DERROTA'}
                </h3>
                <Button onClick={onRestart}>
                    <Undo className="mr-2" />
                    Volver a la Arena
                </Button>
            </div>
        );
    }
    
    return (
        <div className="p-4 rounded-lg bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 grid-rows-2 gap-2 flex-grow">
                 <Button onClick={() => onAttack()} disabled={!isPlayerTurn || !!winner} className="col-span-2 text-lg">
                    <Swords className="mr-2" />
                    Ataque Básico
                </Button>
                <Button disabled={!isPlayerTurn || !!winner}><Shield className="mr-2" />Objetos</Button>
                <Button disabled={!isPlayerTurn || !!winner}>Vacío</Button>
            </div>
             <Button onClick={onFlee} disabled={!isPlayerTurn || !!winner} variant="destructive" className="w-full text-lg h-12">
                <CircleOff className="mr-2" />
                Huir
            </Button>
        </div>
    );
}
