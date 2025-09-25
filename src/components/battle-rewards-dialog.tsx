/**
 * @fileOverview La Cámara de Recompensas.
 * Un componente modal para mostrar las ganancias después de una batalla.
 */
'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Award, Star, Book, Coins, Sparkles, TreasureChest } from 'lucide-react';
import type { BattleResult, Personaje, InventoryItem, EquipmentItem } from '@/lib/types';

type BattleRewardsDialogProps = {
    isOpen: boolean;
    onClose: () => void;
    result: BattleResult | null;
    personaje: Personaje | null;
};

export function BattleRewardsDialog({ isOpen, onClose, result, personaje }: BattleRewardsDialogProps) {
    if (!isOpen || !result || !personaje) {
        return null;
    }

    const { rewards, masteryUpdates } = result;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-3xl text-center text-glow-primary">¡Victoria!</DialogTitle>
                    <DialogDescription className="text-center">Has superado el desafío. Aquí están tus recompensas.</DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <ScrollArea className="max-h-[60vh] pr-4">
                        <div className="space-y-4">
                            {/* Recompensas Principales */}
                            <div className="p-4 rounded-lg bg-secondary/30">
                                <h3 className="font-bold text-lg mb-2 text-primary">Ganancias Principales</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between items-center"><span className='flex items-center gap-2'><Award/> Experiencia</span> <span>+{rewards.xpGained}</span></div>
                                    <div className="flex justify-between items-center"><span className='flex items-center gap-2'><Star/> Exp. de Job</span> <span>+{rewards.xpJobGained}</span></div>
                                    <div className="flex justify-between items-center"><span className='flex items-center gap-2'><Coins/> Códex</span> <span>+{rewards.codexGained}</span></div>
                                </div>
                            </div>
                            {/* Actualizaciones de Maestría */}
                            {masteryUpdates.length > 0 && (
                                <div className="p-4 rounded-lg bg-secondary/30">
                                    <h3 className="font-bold text-lg mb-2 text-primary">Maestría de Habilidad</h3>
                                    <div className="space-y-2 text-sm">
                                        {masteryUpdates.map((update, index) => (
                                            <div key={index} className="flex justify-between items-center">
                                                <span className='flex items-center gap-2'><Sparkles /> {update.skillName}</span>
                                                {update.evolution ? (
                                                     <span className="text-yellow-400">¡Evolucionó a {update.evolution}!</span>
                                                ) : (
                                                    <span>Nivel {update.oldLevel} → {update.newLevel}</span>
                                                )}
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
