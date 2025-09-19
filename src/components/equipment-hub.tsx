

'use client';

import type { Personaje, EquipmentItem, EquipmentBonuses } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Gem, Shield, VenetianMask, Shirt, Hand, Footprints, BookOpen, Axe, User, Ear, Inbox, Sword, Box, CircleOff, BarChart3, ArrowLeft, Swords } from 'lucide-react';
import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Badge } from './ui/badge';
import { CharacterStatusModal } from './character-status-modal';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type EquipmentHubProps = {
    personaje: Personaje;
    equipmentBonuses: EquipmentBonuses;
    onEquipItem: (item: EquipmentItem, slot: keyof Personaje['equipo']) => void;
    onUnequipItem: (slot: keyof Personaje['equipo']) => void;
    onDropNoviceGear: () => void;
    isTrainingMode?: boolean;
};

type EquipmentSlotConfig = {
    slot: keyof Personaje['equipo'];
    label: string;
    icon: React.ReactNode;
};

const equipmentSlotsConfig: EquipmentSlotConfig[] = [
    { slot: 'cabeza', label: 'Cabeza', icon: <VenetianMask /> },
    { slot: 'hombros', label: 'Hombros', icon: <User /> },
    { slot: 'pecho', label: 'Pecho', icon: <Shirt /> },
    { slot: 'capa', label: 'Capa', icon: <BookOpen /> },
    { slot: 'guantes', label: 'Guantes', icon: <Hand /> },
    { slot: 'piernas', label: 'Piernas', icon: <Footprints /> },
    { slot: 'pies', label: 'Pies', icon: <Footprints /> },
    { slot: 'arma', label: 'Mano Principal', icon: <Sword /> },
    { slot: 'escudo', label: 'Mano Secundaria', icon: <Shield /> },
    { slot: 'armaDosManos', label: 'Arma a Dos Manos', icon: <Axe /> },
    { slot: 'amuleto', label: 'Amuleto', icon: <Gem /> },
    { slot: 'anillo1', label: 'Anillo', icon: <Gem /> },
    { slot: 'aretes', label: 'Aretes', icon: <Ear /> },
    { slot: 'codex', label: 'Codex del Alma', icon: <BookOpen /> },
];

const EquipmentSlot = ({ item, label, icon, slot, personaje, onEquipItem, onUnequipItem }: { item: EquipmentItem | null, label:string, icon: React.ReactNode, slot: keyof Personaje['equipo'], personaje: Personaje, onEquipItem: (item: EquipmentItem, slot: keyof Personaje['equipo']) => void; onUnequipItem: (slot: keyof Personaje['equipo']) => void; }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    const inventoryItems = personaje.inventario?.equipamiento?.filter(i => {
        if (slot === 'anillo1') return i.type === 'anillo';
        if (slot === 'codex') return i.type === 'codex';
        if (slot === 'arma') return i.type === 'arma';
        if (slot === 'armaDosManos') return i.type === 'armaDosManos';
        return i.type === slot;
    }) || [];

    const handleEquip = (invItem: EquipmentItem) => {
        onEquipItem(invItem, slot);
        setIsOpen(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <div className="flex flex-col gap-2 p-3 rounded-lg bg-secondary/30 border border-transparent hover:border-primary/50 transition-colors">
                 <DialogTrigger asChild>
                    <div className="flex items-center gap-4 cursor-pointer">
                        <div className="flex items-center justify-center size-12 rounded-md bg-secondary/50 text-primary">
                            {icon}
                        </div>
                        <div className="flex-grow">
                            <p className="text-sm text-muted-foreground">{label}</p>
                            <div className="flex items-center gap-2 flex-wrap">
                                <p className="font-semibold text-base">{item ? item.nombre : 'Vacío'}</p>
                                {item && Object.entries(item.stats).map(([stat, value]) => (
                                    <Badge key={stat} variant="secondary" className="text-xs">{stat}: {value}</Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </DialogTrigger>
                {item && (
                     <Button variant="outline" size="sm" onClick={() => onUnequipItem(slot)} className="w-full">
                        <CircleOff className="mr-2" />
                        Desequipar
                    </Button>
                )}
            </div>
            
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Reserva de {label}</DialogTitle>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto pr-4">
                    {inventoryItems.length > 0 ? (
                        <div className="space-y-2">
                            {inventoryItems.map(invItem => (
                                <div key={invItem.id + Math.random()} className="flex justify-between items-center p-2 rounded-md bg-secondary/20">
                                    <span>{invItem.nombre}</span>
                                    <div className="flex gap-2">
                                        <TooltipProvider>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button variant="outline" size="sm">Ver</Button>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    <div className="p-2">
                                                        <h4 className="font-bold mb-2">{invItem.nombre}</h4>
                                                        <ul className="space-y-1">
                                                            {Object.entries(invItem.stats).map(([stat, value]) => (
                                                                <li key={stat} className="text-sm flex justify-between gap-4">
                                                                    <span>{stat}:</span>
                                                                    <span className="font-bold text-primary">{value}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>

                                        <Button size="sm" onClick={() => handleEquip(invItem)}>Equipar</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                            <Box className="size-16 text-muted-foreground" />
                            <h3 className="mt-4 text-xl font-semibold">Reserva Vacía</h3>
                            <p className="mt-2 text-muted-foreground">No tienes otros objetos de tipo "{label}" en tu inventario.</p>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};

export function EquipmentHub({ personaje, equipmentBonuses, onEquipItem, onUnequipItem, onDropNoviceGear, isTrainingMode = false }: EquipmentHubProps) {
    const router = useRouter();

    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full flex-grow flex flex-col">
            <CardHeader>
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div>
                        <CardTitle className="text-3xl text-glow-primary">Armamento del Héroe</CardTitle>
                        <CardDescription>Gestiona tu equipo. Haz clic en una ranura para cambiar la pieza.</CardDescription>
                    </div>
                     <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                         {isTrainingMode ? (
                            <Button variant="outline" className="w-full" onClick={() => router.back()}>
                                <Swords className="mr-2" />
                                Volver a la Arena
                            </Button>
                         ) : (
                            <Link href="/hub" passHref>
                                <Button variant="outline" className="w-full">
                                    <ArrowLeft className="mr-2" />
                                    Volver al Hub
                                </Button>
                            </Link>
                         )}
                         <Dialog>
                            <DialogTrigger asChild>
                                 <Button variant='secondary' className="w-full">
                                    <BarChart3 className="mr-2"/>
                                    Ver Atributos
                                </Button>
                            </DialogTrigger>
                            <CharacterStatusModal personaje={personaje} equipmentBonuses={equipmentBonuses} />
                        </Dialog>
                        {(!personaje.haRecibidoEquipoNovato || isTrainingMode) && (
                            <Button onClick={onDropNoviceGear} className="w-full">Forjar Equipo de Novato</Button>
                        )}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {equipmentSlotsConfig.map(({ slot, label, icon }) => (
                         <EquipmentSlot 
                            key={slot}
                            item={personaje.equipo[slot]}
                            label={label}
                            icon={icon}
                            slot={slot}
                            personaje={personaje}
                            onEquipItem={onEquipItem}
                            onUnequipItem={onUnequipItem}
                         />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
