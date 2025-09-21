/**
 * @fileOverview Los Controles de Batalla.
 * Contiene los botones de acción para el jugador durante el combate.
 */
'use client';

import type { Personaje, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Swords, Shield, FlaskConical, CircleOff, Undo, Sparkles } from 'lucide-react';
import { ALL_NOVICE_SKILLS } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS } from '@/lib/data/skills/assassin';

const ALL_SKILLS_MAP = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].reduce((acc, s) => ({...acc, [s.id]: s}), {});


type BattleControlsProps = {
    personaje: Personaje;
    onAttack: (skillId?: string) => void;
    onDefend: () => void;
    onUseItem: (itemId: string) => void;
    onFlee: () => void;
    isPlayerTurn: boolean;
    winner: 'player' | 'enemy' | null;
    onRestart: () => void;
};

export function BattleControls({ personaje, onAttack, onFlee, isPlayerTurn, winner, onRestart }: BattleControlsProps) {

    const renderSkillButton = (habilidad: HabilidadAprendida | null, index: number) => {
        if (!habilidad) {
            return <Button key={index} disabled className="flex-1">Vacío</Button>;
        }
        const skillInfo = (ALL_SKILLS_MAP as any)[habilidad.habilidadId];
        if (!skillInfo) {
             return <Button key={index} disabled className="flex-1">Desconocido</Button>;
        }

        return (
            <Button key={index} onClick={() => onAttack(habilidad.habilidadId)} disabled={!isPlayerTurn || !!winner} className="flex-1">
                <Sparkles className="mr-2" />
                {skillInfo.nombre}
            </Button>
        );
    };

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
        <div className="p-4 rounded-lg bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-2">
                <Button onClick={() => onAttack()} disabled={!isPlayerTurn || !!winner} className="col-span-3">
                    <Swords className="mr-2" />
                    Ataque Básico
                </Button>
                {personaje.habilidadesEquipadas.slice(0,4).map(renderSkillButton)}
            </div>
            <div className="grid grid-cols-3 gap-2">
                <Button disabled={!isPlayerTurn || !!winner}><Shield className="mr-2" />Objetos</Button>
                {renderSkillButton(personaje.habilidadesEquipadas[4], 4)}
                <Button onClick={onFlee} disabled={!isPlayerTurn || !!winner} variant="destructive"><CircleOff className="mr-2" />Huir</Button>
            </div>
        </div>
    );
}
