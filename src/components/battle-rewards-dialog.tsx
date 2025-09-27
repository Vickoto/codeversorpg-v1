/**
 * @fileOverview El Santuario de la Victoria (v6.0 - Forja Pura).
 * Reconstruido desde cero para ser un componente de UI puro que solo
 * muestra los datos de recompensa que recibe, sin ninguna lógica interna,
 * siguiendo la "Lección del Santuario Aislado".
 */

import React from 'react';
import type { BattleResult, InventoryItem } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Award, Star, Treasure, Coins, ArrowUp, Sparkles } from 'lucide-react';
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
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-3 bg-secondary/30 rounded-lg">
                                <p className="text-sm text-muted-foreground">XP Obtenido</p>
                                <p className="text-2xl font-bold flex items-center justify-center gap-1"><Star className="text-yellow-300"/> +{rewards.xpGained}</p>
                            </div>
                            <div className="p-3 bg-secondary/30 rounded-lg">
                                <p className="text-sm text-muted-foreground">Job XP</p>
                                <p className="text-2xl font-bold flex items-center justify-center gap-1"><Sparkles className="text-purple-400"/> +{rewards.xpJobGained}</p>
                            </div>
                            <div className="p-3 bg-secondary/30 rounded-lg">
                                <p className="text-sm text-muted-foreground">Códex</p>
                                <p className="text-2xl font-bold flex items-center justify-center gap-1"><Coins className="text-yellow-400"/> +{rewards.codexGained}</p>
                            </div>
                        </div>

                         {/* --- Botín --- */}
                        {rewards.loot.length > 0 && (
                             <div>
                                <h3 className="font-bold text-lg mb-2 text-center text-primary">Botín Obtenido</h3>
                                <div className="p-3 bg-secondary/30 rounded-lg space-y-2">
                                {rewards.loot.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2 text-sm">
                                        <Treasure className="size-4 text-amber-400"/>
                                        <span>{item.nombre} x{item.cantidad || 1}</span>
                                    </div>
                                ))}
                                </div>
                            </div>
                        )}

                        <Separator />

                        {/* --- Progresión --- */}
                        <div className="space-y-3">
                             {hasLeveledUp ? (
                                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-center">
                                    <p className="font-bold text-xl text-green-300">¡HAS SUBIDO DE NIVEL!</p>
                                    <p className="text-3xl font-black">{oldState.nivel} &rarr; {newState.nivel}</p>
                                </div>
                            ) : (
                                <div className="p-3 rounded-lg bg-background/50">
                                    <p className="font-semibold text-primary text-center mb-2">Progreso de Nivel ({oldState.nivel})</p>
                                    <div className="flex items-center gap-2">
                                        <Progress value={newXpProgress} className="h-4 flex-grow" />
                                        <span className="text-xs font-mono text-muted-foreground">{oldState.xp + rewards.xpGained}/{oldState.xpSiguienteNivel}</span>
                                    </div>
                                </div>
                            )}
                             {hasJobLeveledUp ? (
                                 <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30 text-center">
                                    <p className="font-bold text-xl text-purple-300">¡MAESTRÍA DE JOB AUMENTADA!</p>
                                    <p className="text-3xl font-black">{oldState.job.nivelJob} &rarr; {newState.job.nivelJob}</p>
                                </div>
                             ) : (
                                 <div className="p-3 rounded-lg bg-background/50">
                                    <p className="font-semibold text-purple-400 text-center mb-2">Progreso de Job ({oldState.job.nombreJob} Nv. {oldState.job.nivelJob})</p>
                                    <div className="flex items-center gap-2">
                                        <Progress value={newJobXpProgress} className="h-4 flex-grow" />
                                        <span className="text-xs font-mono text-muted-foreground">{oldState.job.xpJob + rewards.xpJobGained}/{oldState.job.xpSiguienteNivelJob}</span>
                                    </div>
                                </div>
                             )}
                             {masteryUpdates && masteryUpdates.length > 0 && (
                                <div>
                                    <h3 className="font-bold text-lg mb-2 text-center text-primary">Progreso de Maestría</h3>
                                    <div className="space-y-2">
                                        {masteryUpdates.map((update, index) => <MasteryUpdateRow key={index} update={update} />)}
                                    </div>
                                </div>
                             )}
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
