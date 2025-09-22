/**
 * @fileOverview La Arena de Batalla (v15.0).
 * Lógica de uso de objetos reforjada para obedecer la selección de objetivo.
 */
'use client';

import React, { useState, useEffect } from 'react';
import type { Personaje, Enemy, Habilidad, InventoryItem } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DoorOpen, Lock, Unlock } from 'lucide-react';
import { motion } from 'framer-motion';
import { TargetSelection } from './battle-simulation/target-selection';
import { BattleScene } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';
import { ALL_SKILLS } from '@/lib/data/skills';

const ALL_SKILLS_MAP = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
    onSkillExecute: (skillId: string, targets: (Personaje | Enemy)[]) => void;
    onItemExecute: (itemId: string, targets: (Personaje | Enemy)[]) => void;
    onFlee: () => void;
};

export function BattleArena({ isOpen, onOpenChange, personaje, enemy, onSkillExecute, onItemExecute, onFlee }: BattleArenaProps) {
    const [view, setView] = useState<'main' | 'skills' | 'items' | 'targeting'>('main');
    const [isDesignerMode, setIsDesignerMode] = useState(false);
    const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const [consoleSize, setConsoleSize] = useState({ width: 896, height: 140 });

    const allies = personaje ? [personaje] : [];
    const enemies = enemy ? [enemy] : [];

    const handleSkillSelect = (skillId: string) => {
        const skill = ALL_SKILLS_MAP[skillId];
        if (!skill) return;

        setSelectedSkillId(skillId);

        if (skill.objetivo === 'Todos los Enemigos') {
            onSkillExecute(skillId, enemies);
            setView('main');
            setSelectedSkillId(null);
        } else if (skill.objetivo === 'Todos los Aliados') {
             onSkillExecute(skillId, allies);
             setView('main');
             setSelectedSkillId(null);
        } else if (skill.objetivo === 'Enemigo' || skill.objetivo === 'Aliado') {
            setView('targeting');
        } else { // Asume 'Propio'
             onSkillExecute(skillId, allies); 
             setView('main'); 
             setSelectedSkillId(null);
        }
    };
    
    const handleItemSelect = (item: InventoryItem) => {
        setSelectedItemId(item.id);
        // Si el item tiene un objetivo definido ('Aliado', 'Enemigo'), SIEMPRE vamos a la pantalla de selección.
        if (item.objetivo) {
            setView('targeting');
        } else { // Si no tiene objetivo, se asume que es para 'Propio' y se ejecuta inmediatamente.
            onItemExecute(item.id, allies);
            setView('main');
            setSelectedItemId(null);
        }
    };

    const handleTargetSelection = (target: Personaje | Enemy) => {
        if (selectedSkillId) {
            onSkillExecute(selectedSkillId, [target]);
        } else if (selectedItemId) {
            onItemExecute(selectedItemId, [target]);
        }
        setView('main');
        setSelectedSkillId(null);
        setSelectedItemId(null);
    }
    
    const handleCancelSelection = () => {
        setView(selectedSkillId ? 'skills' : 'items');
        setSelectedSkillId(null);
        setSelectedItemId(null);
    }

    const handleCloseArena = () => {
        onOpenChange(false);
        setView('main');
        setIsDesignerMode(false);
        setSelectedSkillId(null);
        setSelectedItemId(null);
    }

    const currentSkill = selectedSkillId ? ALL_SKILLS_MAP[selectedSkillId] : null;
    const currentItem = selectedItemId ? personaje?.inventario.consumibles.find(i => i.id === selectedItemId) : null;
    
    let availableAllies: Personaje[] = [];
    let availableEnemies: Enemy[] = [];

    if (view === 'targeting') {
        if (currentSkill) {
            if (currentSkill.objetivo === 'Enemigo') availableEnemies = enemies;
            if (currentSkill.objetivo === 'Aliado') availableAllies = allies;
        } else if (currentItem) {
            if (currentItem.objetivo === 'Aliado') availableAllies = allies;
            if (currentItem.objetivo === 'Enemigo') availableEnemies = enemies;
        }
    }


    return (
        <Dialog open={isOpen} onOpenChange={handleCloseArena}>
            <DialogContent className="w-screen h-screen max-w-full rounded-none p-0 border-4 border-primary bg-black">
                <div className="relative w-full h-full">
                    
                    <div className="absolute top-4 right-4 z-30 flex gap-2">
                         <Button variant="ghost" size="icon" onClick={() => setIsDesignerMode(prev => !prev)}>
                            {isDesignerMode ? <Unlock className="text-green-400" /> : <Lock />}
                         </Button>
                         <Button variant="ghost" size="icon" onClick={handleCloseArena}>
                            <DoorOpen />
                        </Button>
                    </div>
                    
                    <BattleScene 
                        player={personaje} 
                        enemy={enemy} 
                        isDesignerMode={isDesignerMode} 
                    />
                    
                     <motion.div
                        drag={isDesignerMode}
                        dragMomentum={false}
                        className="absolute bottom-4 left-4 z-20 cursor-grab active:cursor-grabbing"
                        style={{ width: consoleSize.width, height: consoleSize.height }}
                     >
                        <Card className="w-full h-full bg-black/80 backdrop-blur-sm border-t-2 border-white/20 rounded-lg relative overflow-hidden">
                            <CardContent className="p-2 flex gap-4 h-full">
                                <BattleControls 
                                    personaje={personaje}
                                    onSkillSelect={handleSkillSelect}
                                    onItemSelect={handleItemSelect}
                                    onFlee={onFlee}
                                    onShowSkills={() => setView('skills')}
                                    onShowItems={() => setView('items')}
                                    onBackToMain={() => setView('main')}
                                    currentView={view}
                                />
                                
                                {view === 'targeting' && (
                                     <TargetSelection 
                                        allies={availableAllies}
                                        enemies={availableEnemies}
                                        onSelect={handleTargetSelection}
                                        onCancel={handleCancelSelection}
                                    />
                                )}
                            </CardContent>
                        </Card>
                        {isDesignerMode && (
                             <motion.div
                                className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize"
                                onPan={(event, info) => {
                                    setConsoleSize(prev => ({
                                        width: Math.max(300, prev.width + info.delta.x),
                                        height: Math.max(100, prev.height + info.delta.y),
                                    }));
                                }}
                            />
                        )}
                    </motion.div>
                </div>
            </DialogContent>
        </Dialog>
    );
}