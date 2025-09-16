
'use client';

import type { Personaje, EquipmentItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Gem, Shield, VenetianMask, Shirt, Hand, Footprints, BookOpen, Axe, Swords, Ear } from 'lucide-react';

type EquipmentHubProps = {
    personaje: Personaje;
};

type EquipmentSlotConfig = {
    slot: keyof Personaje['equipo'];
    label: string;
    icon: React.ReactNode;
};

const equipmentSlotsConfig: EquipmentSlotConfig[] = [
    { slot: 'cabeza', label: 'Cabeza', icon: <VenetianMask /> },
    { slot: 'pecho', label: 'Pecho', icon: <Shirt /> },
    { slot: 'piernas', label: 'Piernas', icon: <Footprints /> },
    { slot: 'pies', label: 'Pies', icon: <Footprints /> },
    { slot: 'arma', label: 'Arma a una mano', icon: <Axe /> },
    { slot: 'escudo', label: 'Escudo', icon: <Shield /> },
    { slot: 'hombros', label: 'Armas a dos manos', icon: <Swords /> },
    { slot: 'guantes', label: 'Guantes', icon: <Hand /> },
    { slot: 'capa', label: 'Capa', icon: <BookOpen /> },
    { slot: 'amuleto', label: 'Amuleto', icon: <Gem /> },
    { slot: 'anillo1', label: 'Anillo', icon: <Gem /> },
    { slot: 'aretes', label: 'Aretes', icon: <Ear /> },
];

const EquipmentSlot = ({ item, label, icon }: { item: EquipmentItem | null, label: string, icon: React.ReactNode }) => {
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 border border-transparent hover:border-primary transition-colors">
                        <div className="flex items-center justify-center size-12 rounded-md bg-secondary/50 text-primary">
                            {icon}
                        </div>
                        <div className="flex-grow">
                            <p className="text-sm text-muted-foreground">{label}</p>
                            <p className="font-semibold text-base">{item ? item.nombre : 'Vacío'}</p>
                        </div>
                    </div>
                </TooltipTrigger>
                <TooltipContent side="right">
                    {item ? (
                        <div className="space-y-1">
                            <p className="font-bold text-base">{item.nombre}</p>
                            <div className="border-t border-border my-1"></div>
                            {Object.entries(item.stats).map(([stat, value]) => (
                                <p key={stat} className="text-sm"><span className="font-semibold">{stat}:</span> {value}</p>
                            ))}
                        </div>
                    ) : (
                        <p>Ranura de {label} vacía</p>
                    )}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

export function EquipmentHub({ personaje }: EquipmentHubProps) {
    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full">
            <CardHeader>
                <CardTitle className="text-3xl text-glow-primary">Armamento del Héroe</CardTitle>
                <CardDescription>Equipa a tu personaje para la batalla. Pasa el ratón sobre una ranura para ver los detalles.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {equipmentSlotsConfig.map(({ slot, label, icon }) => (
                         <EquipmentSlot 
                            key={slot}
                            item={personaje.equipo[slot]}
                            label={label}
                            icon={icon}
                         />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
