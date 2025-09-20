
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Hammer, Skull, Swords, Map, Backpack, Shield } from 'lucide-react';
import type { Zone } from '@/lib/types';
import { Separator } from './ui/separator';

interface ChapterZone extends Partial<Zone> {
    id: string;
    nombre: string;
    descripcion: string;
    isSpecial?: boolean;
    link?: string;
}

type ChapterHubProps = {
    title: string;
    description: string;
    zones: ChapterZone[];
    specialZones?: ChapterZone[];
    isTrainingMode?: boolean;
};

export function ChapterHub({ title, description, zones, specialZones = [], isTrainingMode = false }: ChapterHubProps) {

    const getIcon = (zone: ChapterZone) => {
        if (zone.isSpecial) {
            if (zone.id.includes('forge')) return <Hammer />;
            if (zone.id.includes('inventory')) return <Backpack />;
            if (zone.id.includes('equipment')) return <Shield />;
            return <Hammer />;
        }
        if (zone.boss) return <Skull />;
        return <Swords />;
    }

    const renderZoneCard = (zone: ChapterZone) => {
        const link = zone.isSpecial 
            ? zone.link
            : isTrainingMode ? `/training/prologue/${zone.id}` : `/prologue/${zone.id}`;
        
        if (!link) return null;

        return (
             <Link href={link} key={zone.id} passHref>
                <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                    <CardHeader>
                        <CardTitle className="text-2xl flex items-center gap-2">
                            {getIcon(zone)}
                            {zone.nombre}
                        </CardTitle>
                        <CardDescription>{zone.descripcion}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                         {zone.monsters && zone.monsters.length > 0 && (
                            <div>
                                <h4 className="font-semibold text-sm mb-2">Encuentros comunes:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {zone.monsters.map(m => <span key={m.id} className='text-xs text-muted-foreground'>{m.name}</span>)}
                                </div>
                            </div>
                         )}
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">
                            {zone.isSpecial ? `Ir a ${zone.nombre}` : 'Iniciar Aventura'}
                        </Button>
                    </CardFooter>
                </Card>
            </Link>
        );
    }

    const mapLink = isTrainingMode ? '/training' : '/';

    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 relative">
             <div className="absolute top-4 right-4 md:top-8 md:right-8">
                <Link href={mapLink} passHref>
                    <Button variant="outline">
                        <Map className="mr-2"/>
                        Mapa del Mundo
                    </Button>
                </Link>
            </div>
            <div className="text-center mb-12 pt-16 md:pt-0">
                <h1 className="text-5xl font-bold text-glow-primary tracking-wider">{title}</h1>
                <p className="text-xl text-muted-foreground mt-2">{description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {zones.map(renderZoneCard)}
            </div>

            {specialZones.length > 0 && (
                <>
                    <Separator className="my-12 bg-white/10" />
                     <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-glow-primary tracking-wider">Destinos Especiales</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specialZones.map(renderZoneCard)}
                    </div>
                </>
            )}
        </div>
    );
}
