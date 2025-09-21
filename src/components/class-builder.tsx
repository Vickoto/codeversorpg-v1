/**
 * @fileOverview Refactorización del Banco de Clases.
 * Este archivo ahora exporta los sub-componentes individuales para ser
 * utilizados en el dashboard unificado.
 */

'use client';

import type { Personaje, EquipmentItem, AttributeBuildPreset } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { Badge } from './ui/badge';
import { BookOpen, PlusCircle, RotateCcw, Save, Download, Database } from 'lucide-react';

const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];

export const AttributeManager = ({ personaje, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) => {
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
                    <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-background/50">
                        <span className="font-semibold capitalize">{attr}</span>
                        <div className="flex items-center gap-4">
                            <span className="text-primary font-bold text-lg w-8 text-center">{personaje.atributos[attr] || 0}</span>
                            <Button size="icon" className="size-7" disabled={personaje.puntosDisponibles <= 0} onClick={() => onAttributeIncrease(attr)}><PlusCircle className="size-4" /></Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

export const CodexSelector = ({ personaje, onClassChange }: { personaje: Personaje; onClassChange: (codex: EquipmentItem) => void; }) => {
    // Guardia de seguridad para el inventario y equipamiento
    const allPlayerCodex = Array.from(new Map([...(personaje.inventario?.equipamiento?.filter(i => i.type === 'codex') || []), ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])].map(item => [item.id, item])).values());
    
    return (
        <Card className="bg-secondary/30">
            <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen/>Santuario de Almas</CardTitle><CardDescription>Elige un alma para poseer al Maniquí.</CardDescription></CardHeader>
            <CardContent><ScrollArea className="h-48 pr-4"><div className="space-y-2">{allPlayerCodex.map(codex => (<Button key={codex.id} variant={personaje.equipo.codex?.id === codex.id ? 'default' : 'outline'} onClick={() => onClassChange(codex)} className="w-full">{codex.nombre.replace('(Prueba)', '').trim()}</Button>))}</div></ScrollArea></CardContent>
        </Card>
    );
};

export const SavedBuildsViewer = ({ builds }: { builds: { [claseId: string]: AttributeBuildPreset } }) => {
    const savedBuildsArray = Object.entries(builds || {});
    return (
        <Card className='bg-secondary/30'>
            <CardHeader><CardTitle className="flex items-center gap-2"><Database/> Builds Guardadas (Sim)</CardTitle><CardDescription>Configuraciones guardadas para cada clase.</CardDescription></CardHeader>
            <CardContent><ScrollArea className="h-48 pr-4">{savedBuildsArray.length > 0 ? (savedBuildsArray.map(([claseId, build]) => (<div key={claseId} className="mb-4 p-2 rounded-md bg-background/30"><h4 className="font-bold text-primary">{build.nombre}</h4><div className="flex flex-wrap gap-2 mt-2">{atributosCanónicos.map(attr => (<Badge key={attr} variant="outline">{attr.substring(0,3).toUpperCase()}: {build.puntos[attr]}</Badge>))}</div></div>))) : (<p className="text-sm text-muted-foreground text-center pt-8">No tienes builds guardadas.</p>)}</ScrollArea></CardContent>
        </Card>
    );
};
