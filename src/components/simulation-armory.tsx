

'use client';

import type { Personaje, EquipmentItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Shield, Hammer, CircleOff, Gift, Backpack, Package, ChevronDown, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ALL_CLASS_SETS } from '@/lib/data/test/sets';
import { Separator } from './ui/separator';


type SimulationArmoryProps = {
    personaje: Personaje;
    onEquipItem: (item: EquipmentItem) => void;
    onUnequipItem: (slot: keyof Personaje['equipo']) => void;
    onCheatGiveSet: (set: EquipmentItem[]) => void;
    onUnequipAll: () => void;
    onClearInventory: () => void;
};

const EquipmentSlotView = ({ slot, item, personaje, onUnequip }: { slot: string, item: EquipmentItem | null, personaje: Personaje, onUnequip: (slot: keyof Personaje['equipo']) => void }) => {
    if (!item && slot === 'armaDosManos' && (personaje.equipo.arma || personaje.equipo.escudo)) return null;
    if (!item && (slot === 'arma' || slot === 'escudo') && personaje.equipo.armaDosManos) return null;
    
    // Capitalize first letter of slot
    const formattedSlot = slot.charAt(0).toUpperCase() + slot.slice(1).replace('1', '');

    return (
        <div className="flex justify-between items-center p-2 rounded-md bg-background/50">
            <div>
                <p className="text-xs text-muted-foreground capitalize">{formattedSlot}</p>
                <p className="font-semibold">{item ? item.nombre : 'Vacío'}</p>
            </div>
            {item && (
                <Button size="sm" variant="ghost" className="text-destructive" onClick={() => onUnequip(item.type as keyof Personaje['equipo'])}>
                    <CircleOff />
                </Button>
            )}
        </div>
    )
};


export function SimulationArmory({ personaje, onEquipItem, onUnequipItem, onCheatGiveSet, onUnequipAll, onClearInventory }: SimulationArmoryProps) {
    
    const classKey = personaje.clase as keyof typeof ALL_CLASS_SETS;
    const availableSets = ALL_CLASS_SETS[classKey] || [];

    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-glow-primary flex items-center gap-2">
                    <Shield /> Armería de Simulación
                </CardTitle>
                <CardDescription>
                    Equipa al Maniquí con el arsenal legendario de la clase <span className="font-bold text-primary">{personaje.clase}</span>.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button className="w-full mb-4">
                             <Gift className="mr-2" />
                             Añadir Set a la Bolsa
                             <ChevronDown className="ml-auto" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]">
                        {availableSets.length > 0 ? (
                            availableSets.map((set: {name: string, items: EquipmentItem[]}) => (
                                <DropdownMenuItem key={set.name} onClick={() => onCheatGiveSet(set.items)}>
                                    {set.name}
                                </DropdownMenuItem>
                            ))
                        ) : (
                            <DropdownMenuItem disabled>No hay sets para {personaje.clase}</DropdownMenuItem>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Columna de la Bolsa */}
                    <div>
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Backpack /> Bolsa de Equipo</h3>
                         <ScrollArea className="h-72 pr-4 border bg-secondary/20 rounded-md p-2">
                            {personaje.inventario.equipamiento.length > 0 ? (
                                <div className="space-y-2">
                                {personaje.inventario.equipamiento.filter(i => i.type !== 'codex').map(item => (
                                    <div key={item.id + Math.random()} className="flex justify-between items-center p-2 rounded-md bg-background/50">
                                         <div>
                                            <p className="font-semibold">{item.nombre}</p>
                                            <div className="flex flex-wrap gap-1 mt-1">
                                                {Object.entries(item.stats).map(([stat, value]) => (
                                                    <Badge key={stat} variant="outline" className="text-xs">{stat}: {value}</Badge>
                                                ))}
                                            </div>
                                        </div>
                                        <Button size="sm" onClick={() => onEquipItem(item)}>Equipar</Button>
                                    </div>
                                ))}
                                </div>
                            ): (
                                <p className="text-center text-muted-foreground pt-12">La bolsa está vacía.</p>
                            )}
                        </ScrollArea>
                    </div>
                    {/* Columna del Equipo Equipado */}
                    <div>
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Package /> Equipo Equipado</h3>
                        <ScrollArea className="h-72 pr-4 border bg-secondary/20 rounded-md p-2">
                           <div className="space-y-2">
                                {Object.keys(personaje.equipo).map((slot) => {
                                    if(slot === 'codex') return null; // No mostrar el codex aquí
                                    return <EquipmentSlotView key={slot} slot={slot} personaje={personaje} item={personaje.equipo[slot as keyof Personaje['equipo']]} onUnequip={onUnequipItem} />
                                })}
                           </div>
                        </ScrollArea>
                    </div>
                </div>

                <Separator className="my-4"/>

                <div>
                    <h3 className="text-lg font-semibold mb-2 text-destructive flex items-center gap-2"><Hammer /> Herramientas de Depuración</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Button variant="destructive" onClick={onUnequipAll}>
                            <CircleOff className="mr-2"/> Desequipar Todo
                        </Button>
                        <Button variant="destructive" onClick={onClearInventory}>
                            <Trash2 className="mr-2"/> Vaciar Bolsa
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
