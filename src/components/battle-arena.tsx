/**
 * @fileOverview La Arena de Batalla (v23.0).
 * Se corrige el bug de posicionamiento para que la consola de acciones
 * mantenga su posición y tamaño después de salir del Modo Diseñador.
 */
'use client';

import React, { useState, useEffect } from 'react';
import type { Personaje, Enemy, Habilidad, InventoryItem } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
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
    const [consoleSize, setConsoleSize] = useState<{ width: number, height: number } | null>(null);
    const [consolePosition, setConsolePosition] = useState<{ x: number, y: number } | null>(null);
    const consoleRef = React.useRef<HTMLDivElement>(null);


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
             onSkillExecute(skillId, [personaje!]); 
             setView('main'); 
             setSelectedSkillId(null);
        }
    };
    
    const handleItemSelect = (item: InventoryItem) => {
        if (item.objetivo === 'Aliado') {
            setSelectedItemId(item.id);
            setView('targeting');
        } else {
             // Lógica de auto-uso
            onItemExecute(item.id, [personaje!]);
            setView('main');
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
        setView(selectedSkillId ? 'skills' : 'items'); // Vuelve a skills o items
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
    
    const handleResetLayout = () => {
        setConsolePosition(null);
        setConsoleSize(null);
        // Aquí también se resetearían las posiciones de los sprites si estuvieran en este componente.
    }

    const currentSkill = selectedSkillId ? ALL_SKILLS_MAP[selectedSkillId] : null;
    
    let availableAllies: Personaje[] = [];
    let availableEnemies: Enemy[] = [];

    if (view === 'targeting') {
       if (selectedSkillId) {
            const skill = ALL_SKILLS_MAP[selectedSkillId];
            if (skill?.objetivo === 'Enemigo') availableEnemies = enemies;
            if (skill?.objetivo === 'Aliado') availableAllies = allies;
       } else if (selectedItemId) {
           // Asumimos que los objetos solo pueden ser para aliados por ahora
           availableAllies = allies;
       }
    }


    return (
        <Dialog open={isOpen} onOpenChange={handleCloseArena}>
            <DialogContent className="w-screen h-screen max-w-full rounded-none p-0 border-4 border-primary bg-black">
                <div className="relative w-full h-full flex flex-col justify-end items-center">
                    
                    <div className="absolute top-4 right-4 z-30 flex gap-2">
                         <Button variant="ghost" size="icon" onClick={() => setIsDesignerMode(prev => !prev)}>
                            {isDesignerMode ? <Unlock className="text-green-400" /> : <Lock />}
                         </Button>
                         <Button variant="ghost" size="icon" onClick={handleCloseArena}>
                            <DoorOpen />
                        </Button>
                    </div>
                    
                    <div className="absolute inset-0 z-0">
                      <BattleScene 
                          player={personaje} 
                          enemy={enemy} 
                          isDesignerMode={isDesignerMode} 
                          onResetLayout={handleResetLayout}
                      />
                    </div>
                    
                     <motion.div
                        ref={consoleRef}
                        drag={isDesignerMode}
                        dragMomentum={false}
                        onDragEnd={(event, info) => {
                            if (consoleRef.current) {
                                const rect = consoleRef.current.getBoundingClientRect();
                                setConsolePosition({ x: rect.left, y: rect.top });
                            }
                        }}
                        className="relative z-20 cursor-grab active:cursor-grabbing w-[95%] md:w-auto mb-4"
                        style={
                           (consolePosition || consoleSize) ? {
                                position: 'fixed',
                                left: consolePosition ? consolePosition.x : undefined,
                                top: consolePosition ? consolePosition.y : undefined,
                                width: consoleSize ? consoleSize.width : undefined,
                                height: consoleSize ? consoleSize.height : undefined,
                            } : {}
                        }
                     >
                        <div className="w-full h-full bg-black/80 backdrop-blur-sm border-t-2 border-white/20 rounded-lg relative overflow-hidden flex flex-col md:flex-row gap-4 p-2">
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
                        </div>
                        {isDesignerMode && (
                             <motion.div
                                className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize hidden md:block"
                                onPan={(event, info) => {
                                    if(consoleRef.current) {
                                        const newWidth = Math.max(300, consoleRef.current.offsetWidth + info.delta.x);
                                        const newHeight = Math.max(100, consoleRef.current.offsetHeight + info.delta.y);
                                        setConsoleSize({ width: newWidth, height: newHeight });
                                    }
                                }}
                            />
                        )}
                    </motion.div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
