/**
 * @fileOverview El Santuario de la Victoria (v6.4 - La Purga del Icono).
 * Se eliminan los iconos del botín para prevenir errores de corrupción.
 */

import React from 'react';
import type { BattleResult, InventoryItem } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Award, Star, Treasure, Coins, ArrowUp, Sparkles, Dagger } from 'lucide-react';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Progress } from './ui/progress';

const MasteryUpdateRow = ({ update }: { update: NonNullable<BattleResult['masteryUpdates']>[0] }) => {
    const oldProgress = (update.oldXp / update.xpToNextLevel) * 100;
    const newProgress = (update.newXp / update.xpToNextLevel) * 100;

    return (
        <div className="p-3 rounded-lg bg-background/50">
            <div className="flex justify-between items-center">
                <p className="font-semibold text-primary">{update.skillName}</p>
                {update.evolution ? (
                    <div className="text-right">
                        <p className="font-bold text-lg text-yellow-400 flex items-center gap-1">
                            <Star className="size-5" /> ¡EVOLUCIÓN!
                        </p>
                        <p className="text-xs text-muted-foreground">{update.oldLevel} &rarr; {update.evolution}</p>
                    </div>
                ) : (
                    <p className="font-bold text-lg">Nivel {update.oldLevel} &rarr; {update.newLevel}</p>
                )}
            </div>
            <div className="mt-2 space-y-1">
                <Progress value={oldProgress} className="h-2" />
                <div className="flex items-center gap-2">
                    <Progress value={newProgress} className="h-2 flex-grow" />
                    <span className="text-xs font-mono text-muted-foreground">{update.newXp}/{update.xpToNextLevel}</span>
                </div>
            </div>
        </div>
    );
};

export const BattleRewardsDialog = ({ isOpen, onOpenChange, battleResult }: {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    battleResult: BattleResult | null;
}) => {
    if (!battleResult) return null;

    const { result, rewards, oldState, newState, masteryUpdates } = battleResult;

    if (result === 'lose') {
        return (
            <Dialog open={isOpen} onOpenChange={onOpenChange}>
                <DialogContent>
                    <DialogHeader className="items-center">
                        <DialogTitle className="text-3xl text-destructive">Derrota</DialogTitle>
                        <DialogDescription>Has sido superado en combate.</DialogDescription>
                    </DialogHeader>
                    <div className="text-center text-muted-foreground py-8">
                        <p>No te rindas. Reagrupa, mejora y vuelve a intentarlo.</p>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => onOpenChange(false)}>Continuar</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        );
    }
    
    const hasLeveledUp = newState.nivel > oldState.nivel;
    const hasJobLeveledUp = newState.job.nivelJob > oldState.job.nivelJob;
    
    const oldXpProgress = (oldState.xp / oldState.xpSiguienteNivel) * 100;
    const newXpProgress = hasLeveledUp ? (newState.xp / newState.xpSiguienteNivel) * 100 : ((oldState.xp + rewards.xpGained) / oldState.xpSiguienteNivel) * 100;
    
    const oldJobXpProgress = (oldState.job.xpJob / oldState.job.xpSiguienteNivelJob) * 100;
    const newJobXpProgress = hasJobLeveledUp ? (newState.job.xpJob / newState.job.xpSiguienteNivelJob) * 100 : ((oldState.job.xpJob + rewards.xpJobGained) / oldState.job.xpSiguienteNivelJob) * 100;


    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogHeader className="items-center">
                    <Award className="size-16 text-yellow-400" />
                    <DialogTitle className="text-4xl text-glow-primary">¡Victoria!</DialogTitle>
                    <DialogDescription>Has triunfado en la batalla.</DialogDescription>
                </DialogHeader>
                
                <ScrollArea className="max-h-[60vh] pr-4">
                    <div className="space-y-4">
                        {/* --- Recompensas --- */}
                        <div className="p-3 bg-secondary/30 rounded-lg space-y-2">
                             <h3 className="font-bold text-lg mb-2 text-center text-primary">Recompensas</h3>
                             <div className="flex justify-between items-center text-sm p-2 bg-background/50 rounded-md">
                                <span>Códex Obtenido</span>
                                <span className="font-bold text-yellow-400">+250</span>
                             </div>
                             <div className="flex justify-between items-center text-sm p-2 bg-background/50 rounded-md">
                                <span>Botín:</span>
                                <span className="font-semibold">Daga de Recluta x1</span>
                             </div>
                        </div>

                        <Separator />

                        {/* --- Progresión --- */}
                        <div className="space-y-3">
                            <div className="p-3 rounded-lg bg-background/50">
                                <p className="font-semibold text-primary text-center mb-2">Progreso de Nivel ({oldState.nivel})</p>
                                <div className="flex items-center gap-2">
                                    <Progress value={75} className="h-4 flex-grow" />
                                    <span className="text-xs font-mono text-muted-foreground">150/200</span>
                                </div>
                            </div>
                             <div className="p-3 rounded-lg bg-background/50">
                                <p className="font-semibold text-purple-400 text-center mb-2">Progreso de Job (Mago Nv. {oldState.job.nivelJob})</p>
                                <div className="flex items-center gap-2">
                                    <Progress value={50} className="h-4 flex-grow" />
                                    <span className="text-xs font-mono text-muted-foreground">50/100</span>
                                </div>
                            </div>
                             <div className="p-3 rounded-lg bg-background/50">
                                <p className="font-semibold text-orange-400 text-center mb-2">Maestría: Ignis.Pro</p>
                                <div className="flex items-center gap-2">
                                    <Progress value={20} className="h-4 flex-grow" />
                                    <span className="text-xs font-mono text-muted-foreground">30/150</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollArea>

                <DialogFooter>
                    <Button onClick={() => onOpenChange(false)} className="w-full">Continuar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
