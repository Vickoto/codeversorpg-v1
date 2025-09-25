/**
 * @fileOverview La Cámara del Ascenso (v2.0 - Refundación).
 * Muestra las ganancias de batalla con barras de progreso animadas.
 */
'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Award, Star, Book, Coins, Sparkles, TreasureChest } from 'lucide-react';
import type { BattleResult } from '@/lib/types';
import { Progress } from './ui/progress';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type BattleRewardsDialogProps = {
    isOpen: boolean;
    onClose: () => void;
    result: BattleResult | null;
};

const StatBar = ({ label, icon, oldValue, newValue, maxValue, colorClass }: { label: string, icon: React.ReactNode, oldValue: number, newValue: number, maxValue: number, colorClass: string }) => {
    const [progress, setProgress] = useState((oldValue / maxValue) * 100);

    useEffect(() => {
        // Animate the progress bar
        const timeout = setTimeout(() => setProgress((newValue / maxValue) * 100), 100);
        return () => clearTimeout(timeout);
    }, [newValue, maxValue]);

    return (
        <div className="space-y-1">
            <div className="flex justify-between items-center text-sm">
                <span className='flex items-center gap-2'>{icon} {label}</span>
                <span className="font-mono">{Math.floor(newValue)} / {maxValue}</span>
            </div>
            <div className="relative">
                <Progress value={(oldValue / maxValue) * 100} className={`h-3 ${colorClass.replace('bg-', 'bg-opacity-30')}`} />
                <motion.div
                    className={`absolute top-0 left-0 h-3 rounded-full ${colorClass}`}
                    initial={{ width: `${(oldValue / maxValue) * 100}%` }}
                    animate={{ width: `${(newValue / maxValue) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                />
            </div>
        </div>
    )
}


export function BattleRewardsDialog({ isOpen, onClose, result }: BattleRewardsDialogProps) {
    if (!isOpen || !result) {
        return null;
    }

    const { rewards, masteryUpdates, oldState, newState } = result;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-3xl text-center text-glow-primary">¡Victoria!</DialogTitle>
                    <DialogDescription className="text-center">Has superado el desafío. Aquí están tus recompensas.</DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <ScrollArea className="max-h-[60vh] pr-4">
                        <div className="space-y-4">
                            {/* Recompensas Principales */}
                            <div className="p-4 rounded-lg bg-secondary/30 space-y-3">
                                <h3 className="font-bold text-lg mb-2 text-primary">Progreso del Aventurero</h3>
                                
                                <StatBar 
                                    label="Experiencia"
                                    icon={<Award/>}
                                    oldValue={oldState.xp}
                                    newValue={newState.xp}
                                    maxValue={oldState.xpSiguienteNivel}
                                    colorClass="bg-yellow-400"
                                />

                                <StatBar 
                                    label="Exp. de Job"
                                    icon={<Star/>}
                                    oldValue={oldState.job.xpJob}
                                    newValue={newState.job.xpJob}
                                    maxValue={oldState.job.xpSiguienteNivelJob}
                                    colorClass="bg-purple-500"
                                />

                                <div className="flex justify-between items-center text-sm pt-2">
                                    <span className='flex items-center gap-2'><Coins/> Códex Obtenido</span>
                                    <span className="font-mono font-bold text-lg text-yellow-400">+{rewards.codexGained}</span>
                                </div>

                                {oldState.nivel < newState.nivel && <p className="text-center font-bold text-green-400 animate-pulse">¡Subiste de Nivel! Ahora eres Nivel {newState.nivel}</p>}
                                {oldState.job.nivelJob < newState.job.nivelJob && <p className="text-center font-bold text-purple-400 animate-pulse">¡Subiste de Nivel de Job! Ahora eres Nivel {newState.job.nivelJob}</p>}
                            </div>

                            {/* Actualizaciones de Maestría */}
                            {masteryUpdates.length > 0 && (
                                <div className="p-4 rounded-lg bg-secondary/30">
                                    <h3 className="font-bold text-lg mb-2 text-primary">Maestría de Habilidad</h3>
                                    <div className="space-y-3">
                                        {masteryUpdates.map((update, index) => (
                                            <div key={index}>
                                                <div className='flex justify-between items-baseline'>
                                                    <span className='flex items-center gap-2 text-sm'><Sparkles /> {update.skillName}</span>
                                                    {update.evolution ? (
                                                        <span className="text-sm font-bold text-yellow-400">¡Evolucionó a {update.evolution}!</span>
                                                    ) : (
                                                        <span className="text-sm text-muted-foreground">Nivel {update.oldLevel} → {update.newLevel}</span>
                                                    )}
                                                </div>
                                                <StatBar
                                                     label=""
                                                     icon={<></>}
                                                     oldValue={update.oldXp}
                                                     newValue={update.newXp}
                                                     maxValue={update.xpToNextLevel}
                                                     colorClass="bg-blue-500"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Botín */}
                            {rewards.loot.length > 0 && (
                                <div className="p-4 rounded-lg bg-secondary/30">
                                    <h3 className="font-bold text-lg mb-2 text-primary">Botín Obtenido</h3>
                                    <div className="space-y-2 text-sm">
                                        {rewards.loot.map((item, index) => (
                                            <div key={index} className="flex justify-between items-center"><span className='flex items-center gap-2'><TreasureChest/> {item.nombre}</span> <span>x{item.cantidad || 1}</span></div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>
                <DialogFooter>
                    <Button onClick={onClose}>Continuar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
