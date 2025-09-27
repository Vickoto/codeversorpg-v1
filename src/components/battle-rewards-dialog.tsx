/**
 * @fileOverview El Santuario de la Victoria (v7.0 - Purga de Iconos y Botín).
 * Se eliminan los iconos y la sección de botín para eliminar la fuente de corrupción.
 */

import React from 'react';
import type { BattleResult, InventoryItem } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Award } from 'lucide-react';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Progress } from './ui/progress';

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
    
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogHeader className="items-center">
                    <Award className="size-16 text-yellow-400" />
                    <DialogTitle className="text-4xl text-glow-primary">¡Victoria!</DialogTitle>
                    <DialogDescription>Resumen de Recompensas (Prueba)</DialogDescription>
                </DialogHeader>
                
                <ScrollArea className="max-h-[60vh] pr-4">
                    <div className="space-y-4">
                        <div className="space-y-3">
                            <div className="p-3 rounded-lg bg-background/50">
                                <p className="font-semibold text-primary text-center mb-2">Progreso de Nivel</p>
                                <div className="flex items-center gap-2">
                                    <Progress value={75} className="h-4 flex-grow" />
                                    <span className="text-xs font-mono text-muted-foreground">150/200</span>
                                </div>
                            </div>
                             <div className="p-3 rounded-lg bg-background/50">
                                <p className="font-semibold text-purple-400 text-center mb-2">Progreso de Job</p>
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
