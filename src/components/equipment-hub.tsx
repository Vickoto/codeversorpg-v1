
'use client';

import type { Personaje, EquipmentItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';
import { Gem, Shield, Sword, VenetianMask } from 'lucide-react'; // Placeholder icons

type EquipmentHubProps = {
    personaje: Personaje;
};

// Map slot names to icons and positions
const equipmentSlotsConfig = [
    { slot: 'cabeza', icon: <VenetianMask />, angle: 0 },
    { slot: 'hombros', icon: <Gem />, angle: 30 },
    { slot: 'capa', icon: <Gem />, angle: 60 },
    { slot: 'pecho', icon: <Shield />, angle: 90 },
    { slot: 'guantes', icon: <Gem />, angle: 120 },
    { slot: 'piernas', icon: <Gem />, angle: 150 },
    { slot: 'pies', icon: <Gem />, angle: 180 },
    { slot: 'arma', icon: <Sword />, angle: 210 },
    { slot: 'escudo', icon: <Shield />, angle: 240 },
    { slot: 'amuleto', icon: <Gem />, angle: 270 },
    { slot: 'anillo1', icon: <Gem />, angle: 300 },
    { slot: 'anillo2', icon: <Gem />, angle: 330 },
];


const EquipmentSlot = ({ item, icon, angle }: { item: EquipmentItem | null, icon: React.ReactNode, angle: number }) => {
    const radius = 200; // Radius of the circle in pixels
    const x = radius * Math.cos((angle - 90) * Math.PI / 180);
    const y = radius * Math.sin((angle - 90) * Math.PI / 180);

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        className="absolute flex items-center justify-center w-16 h-16 rounded-full bg-secondary/50 border-2 border-primary/30 transition-all hover:border-primary hover:scale-110"
                        style={{
                            transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                            top: '50%',
                            left: '50%',
                        }}
                    >
                        {item ? (
                            <Image src={item.icon || 'https://placehold.co/64x64/000000/FFF?text=?'} alt={item.nombre} width={40} height={40} className="rounded-md" />
                        ) : (
                            <div className="text-primary/50">{icon}</div>
                        )}
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    {item ? (
                        <>
                            <p className="font-bold">{item.nombre}</p>
                            {Object.entries(item.stats).map(([stat, value]) => (
                                <p key={stat}>{stat}: {value}</p>
                            ))}
                        </>
                    ) : (
                        <p>Vacío</p>
                    )}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

export function EquipmentHub({ personaje }: EquipmentHubProps) {
    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                <CardTitle className="text-3xl text-glow-primary">Círculo de Armamento</CardTitle>
                <CardDescription>Equipa a tu personaje para la batalla.</CardDescription>
            </CardHeader>
            <CardContent className="min-h-[500px] flex items-center justify-center">
                <div className="relative w-[450px] h-[450px]">
                    {/* Character Avatar in the center */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <Image
                            src={personaje.avatarUrl}
                            alt={personaje.nombre}
                            width={128}
                            height={128}
                            className="rounded-full border-4 border-primary"
                        />
                    </div>
                    {/* Equipment Slots */}
                    {equipmentSlotsConfig.map(({ slot, icon, angle }) => (
                         <EquipmentSlot 
                            key={slot}
                            item={personaje.equipo[slot as keyof typeof personaje.equipo]}
                            icon={icon}
                            angle={angle}
                         />
                    ))}

                </div>
            </CardContent>
        </Card>
    );
}
