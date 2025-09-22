/**
 * @fileOverview El Panel de Controles de Batalla (v2.0).
 * Simplificado para las acciones principales.
 */
'use client';

import { Button } from '@/components/ui/button';
import { Swords, Zap, Shield, FlaskConical, CircleOff, Undo, Sparkles } from 'lucide-react';
import type { HabilidadAprendida } from '@/lib/types';


type BattleControlsProps = {
    onAttack: () => void;
    onSkill: () => void;
};


export function BattleControls({ onAttack, onSkill }: BattleControlsProps) {

    return (
        <div className='w-48 space-y-1 shrink-0'>
             <Button className="w-full justify-start" variant="ghost" onClick={onAttack}>
                <Swords className="mr-2" /> Ataque Básico
            </Button>
            <Button className="w-full justify-start" variant="ghost" onClick={onSkill}>
                <Zap className="mr-2" /> Habilidad
            </Button>
        </div>
    );
}
