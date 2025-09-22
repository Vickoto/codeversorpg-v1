/**
 * @fileOverview Refactorización del Banco de Clases.
 * Este archivo ahora exporta los sub-componentes individuales para ser
 * utilizados en el dashboard unificado.
 */

'use client';

import { useState } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { Badge } from './ui/badge';
import { BookOpen, PlusCircle, RotateCcw, Save, Download, Database } from 'lucide-react';
import { Input } from './ui/input';
import { attributeIcons } from '@/lib/icons';

const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];

export const AttributeManager = ({ personaje, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos'], amount: number) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) => {
    const [points, setPoints] = useState<Record<keyof Personaje['atributos'], number>>({
        fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, vitalidad: 0, constitucion: 0, suerte: 0
    });

    const handlePointChange = (attr: keyof Personaje['atributos'], value: string) => {
        const numValue = parseInt(value, 10);
        if (!isNaN(numValue) && numValue >= 0) {
            setPoints(prev => ({ ...prev, [attr]: numValue }));
        } else if (value === '') {
            setPoints(prev => ({ ...prev, [attr]: 0 }));
        }
    };
    
    const handleAssign = (attr: keyof Personaje['atributos']) => {
        const amount = points[attr];
        if (amount > 0) {
            onAttributeIncrease(attr, amount);
            setPoints(prev => ({...prev, [attr]: 0}));
        }
    };

    return (
        <Card className='bg-secondary/30'>
            <CardHeader>
                <CardTitle>Atributos Primarios</CardTitle>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-2'>
                    <CardDescription>Puntos: {personaje.puntosDisponibles}</CardDescription>
                    <TooltipProvider>
                        <div className="flex gap-2">
                            <Tooltip><TooltipTrigger asChild><Button onClick={onSaveBuild} size="icon" variant="outline"><Save/></Button></TooltipTrigger><TooltipContent><p>Guardar Build</p></TooltipContent></Tooltip>
                            <Tooltip><TooltipTrigger asChild><Button onClick={onLoadBuild} size="icon"><Download/></Button></TooltipTrigger><TooltipContent><p>Cargar Build</p></TooltipContent></Tooltip>
                            <Tooltip><TooltipTrigger asChild><Button onClick={onResetAttributes} size="icon" variant="destructive"><RotateCcw/></Button></TooltipTrigger><TooltipContent><p>Resetear Atributos</p></TooltipContent></Tooltip>
                        </div>
                    </TooltipProvider>
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                {atributosCanónicos.map((attr) => (
                    <div key={attr} className="flex flex-wrap items-center justify-between p-2 rounded-md bg-background/50 gap-2">
                        <span className="font-semibold capitalize flex-1 flex items-center gap-2">
                            {attributeIcons[attr]}
                            {attr}
                        </span>
                        <div className="flex items-center gap-2">
                            <span className="text-primary font-bold text-lg w-8 text-center">{personaje.atributos[attr] || 0}</span>
                             <Input 
                                type="number" 
                                value={points[attr] || ''}
                                onChange={(e) => handlePointChange(attr, e.target.value)}
                                className="w-16 h-8 text-center"
                                placeholder='0'
                                min="0"
                                max={personaje.puntosDisponibles}
                            />
                            <Button size="sm" className="h-8" disabled={personaje.puntosDisponibles < (points[attr] || 0) || (points[attr] || 0) === 0} onClick={() => handleAssign(attr)}>Asignar</Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};


export const SavedBuildsViewer = ({ builds }: { builds: { [claseId: string]: AttributeBuildPreset } }) => {
    const savedBuildsArray = Object.entries(builds || {});
    return (
        <Card className='bg-secondary/30'>
            <CardHeader><CardTitle className="flex items-center gap-2"><Database/> Builds Guardadas (Sim)</CardTitle><CardDescription>Configuraciones guardadas para cada clase.</CardDescription></CardHeader>
            <CardContent>
                <ScrollArea className="h-full max-h-48 pr-4">
                    {savedBuildsArray.length > 0 ? (
                        savedBuildsArray.map(([claseId, build]) => (
                            <div key={claseId} className="mb-4 p-2 rounded-md bg-background/30">
                                <h4 className="font-bold text-primary">{build.nombre}</h4>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {atributosCanónicos.map(attr => (
                                        <Badge key={attr} variant="outline">{attr.substring(0,3).toUpperCase()}: {build.puntos[attr]}</Badge>
                                    ))}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground text-center pt-8">No tienes builds guardadas.</p>
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
    );
};
