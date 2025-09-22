/**
 * @fileOverview La Arena de Batalla (v27.0).
 * El estado del layout ahora se gestiona aquí, en el orquestador principal de la arena.
 */
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { DoorOpen, Lock, Unlock } from 'lucide-react';
import { motion } from 'framer-motion';
import { TargetSelection } from './battle-simulation/target-selection';
import { BattleScene, LayoutState } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';


type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
    onSkillExecute: (skillId: string, targets: (Personaje | Enemy)[]) => void;
    onItemExecute: (itemId: string, targets: (Personaje | Enemy)[]) => void;
    onFlee: () => void;
    layouts: Record<string, LayoutState>;
    setLayouts: (updater: (layouts: Record<string, LayoutState>) => Record<string, LayoutState>) => void;
};


export function BattleArena({ isOpen, onOpenChange, personaje, enemy, onSkillExecute, onItemExecute, onFlee, layouts, setLayouts }: BattleArenaProps) {
    const [view, setView] = useState<'main' | 'skills' | 'items' | 'targeting'>('main');
    const [isDesignerMode, setIsDesignerMode] = useState(false);
    const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    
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
    
    const handleItemSelect = (item: any) => {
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
    
    const handleResetLayout = () => {
        setLayouts(() => ({}));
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
                          layouts={layouts}
                          setLayouts={setLayouts}
                      />
                    </div>
                    
                    <motion.div
                        drag={isDesignerMode}
                        dragMomentum={false}
                        onDragEnd={(event, info) => {
                           setLayouts(prev => ({...prev, console: { ...prev.console, position: {x: info.offset.x, y: info.offset.y}}}));
                        }}
                        animate={layouts['console'] || {}}
                        className="relative z-20 cursor-grab active:cursor-grabbing w-[95%] md:w-auto mb-4"
                        style={layouts['console']?.position || layouts['console']?.size ? {
                           position: 'relative',
                           top: layouts['console']?.position?.y,
                           left: layouts['console']?.position?.x,
                           width: layouts['console']?.size?.width,
                           height: layouts['console']?.size?.height,
                        } : {}}
                     >
                        <div className="w-full h-full bg-black/80 backdrop-blur-sm border-t-2 border-white/20 rounded-lg relative flex gap-4 p-2">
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
                                className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize hidden md:block z-30"
                                onPan={(event, info) => {
                                    setLayouts(prev => {
                                        const currentWidth = prev.console?.size?.width || 500;
                                        const currentHeight = prev.console?.size?.height || 140;
                                        return {
                                            ...prev,
                                            console: {
                                                ...prev.console,
                                                size: {
                                                    width: Math.max(300, currentWidth + info.delta.x),
                                                    height: Math.max(100, currentHeight + info.delta.y)
                                                }
                                            }
                                        }
                                    });
                                }}
                            />
                        )}
                    </motion.div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
