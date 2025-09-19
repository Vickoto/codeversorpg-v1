
'use client';

import type { Personaje, EquipmentItem } from '@/lib/types';
import { Badge } from './ui/badge';
import { Gem, Shield, VenetianMask, Shirt, Hand, Footprints, BookOpen, Axe, Sword, Ear, User } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

type EquipmentSlotConfig = {
    slot: keyof Personaje['equipo'];
    label: string;
    icon: React.ReactNode;
};

const equipmentSlotsConfig: EquipmentSlotConfig[] = [
    { slot: 'cabeza', label: 'Cabeza', icon: <VenetianMask className="size-4" /> },
    { slot: 'hombros', label: 'Hombros', icon: <User className="size-4" /> },
    { slot: 'pecho', label: 'Pecho', icon: <Shirt className="size-4" /> },
    { slot: 'capa', label: 'Capa', icon: <BookOpen className="size-4" /> },
    { slot: 'guantes', label: 'Guantes', icon: <Hand className="size-4" /> },
    { slot: 'piernas', label: 'Piernas', icon: <Footprints className="size-4" /> },
    { slot: 'pies', label: 'Pies', icon: <Footprints className="size-4" /> },
    { slot: 'arma', label: 'Mano Principal', icon: <Sword className="size-4" /> },
    { slot: 'escudo', label: 'Mano Secundaria', icon: <Shield className="size-4" /> },
    { slot: 'armaDosManos', label: 'Arma a Dos Manos', icon: <Axe className="size-4" /> },
    { slot: 'amuleto', label: 'Amuleto', icon: <Gem className="size-4" /> },
    { slot: 'anillo1', label: 'Anillo', icon: <Gem className="size-4" /> },
    { slot: 'aretes', label: 'Aretes', icon: <Ear className="size-4" /> },
    { slot: 'codex', label: 'Codex del Alma', icon: <BookOpen className="size-4" /> },
];

export function EquippedItems({ equipo }: { equipo: Personaje['equipo'] }) {
    const equipped = equipmentSlotsConfig.map(config => ({
        ...config,
        item: equipo[config.slot]
    })).filter(slot => slot.item !== null);

    if (equipped.length === 0) {
        return (
            <div className="flex items-center justify-center p-4 rounded-md border border-dashed text-sm text-muted-foreground">
                Ningún objeto equipado.
            </div>
        )
    }

    return (
        <ScrollArea className="h-48">
            <div className="space-y-3 pr-4">
                {equipped.map(({ slot, label, icon, item }) => (
                    <div key={slot} className="flex items-start gap-3 p-2 rounded-md bg-secondary/30">
                        <div className="text-primary pt-1">{icon}</div>
                        <div className='flex-grow'>
                            <p className="text-sm font-semibold leading-tight">{item!.nombre}</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {Object.entries(item!.stats).map(([stat, value]) => (
                                    <Badge key={stat} variant="secondary" className="text-xs">{stat}: {value}</Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    );
}


    
