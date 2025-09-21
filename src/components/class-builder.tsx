
'use client';

import type { Personaje, EquipmentItem, AttributeBuildPreset } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCheck, BookOpen, PlusCircle, RotateCcw, Save, Download, ArrowLeft, Database, Swords } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { PlayerStatusCard } from './player-status-card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';


const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];

function AttributeManager({ personaje, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) {
    return (
        <Card className='bg-secondary/30'>
            <CardHeader>
                <CardTitle>Atributos Primarios</CardTitle>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-2'>
                    <CardDescription>Puntos: {personaje.puntosDisponibles}</CardDescription>
                    <TooltipProvider>
                        <div className="flex gap-2">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button onClick={onSaveBuild} size="icon" variant="outline"><Save/></Button>
                                </TooltipTrigger>
                                <TooltipContent><p>Guardar Build</p></TooltipContent>
                            </Tooltip>
                             <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button onClick={onLoadBuild} size="icon"><Download/></Button>
                                </TooltipTrigger>
                                <TooltipContent><p>Cargar Build</p></TooltipContent>
                            </Tooltip>
                             <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button onClick={onResetAttributes} size="icon" variant="destructive"><RotateCcw/></Button>
                                </TooltipTrigger>
                                <TooltipContent><p>Resetear Atributos</p></TooltipContent>
                            </Tooltip>
                        </div>
                    </TooltipProvider>
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                {atributosCanónicos.map((attr) => (
                    <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-background/50">
                        <span className="font-semibold capitalize">{attr}</span>
                        <div className="flex items-center gap-4">
                            <span className="text-primary font-bold text-lg w-8 text-center">
                                {personaje.atributos[attr] || 0}
                            </span>
                            <Button size="icon" className="size-7" disabled={personaje.puntosDisponibles <= 0} onClick={() => onAttributeIncrease(attr)}>
                                <PlusCircle className="size-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}

function CodexSelector({ personaje, onClassChange }: { personaje: Personaje; onClassChange: (codex: EquipmentItem) => void; }) {
    const allPlayerCodex = Array.from(new Map([
        ...personaje.inventario.equipamiento.filter(i => i.type === 'codex'),
        ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])
    ].map(item => [item.id, item])).values());
    
    return (
        <Card className="bg-secondary/30">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookOpen/>Santuario de Almas</CardTitle>
                <CardDescription>Elige un alma para poseer al Maniquí.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-48 pr-4">
                    <div className="space-y-2">
                    {allPlayerCodex.map(codex => (
                        <Button 
                            key={codex.id} 
                            variant={personaje.equipo.codex?.id === codex.id ? 'default' : 'outline'}
                            onClick={() => onClassChange(codex)}
                            className="w-full"
                        >
                            {codex.nombre.replace('(Prueba)', '').trim()}
                        </Button>
                    ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}

function SavedBuildsViewer({ builds }: { builds: { [claseId: string]: AttributeBuildPreset } }) {
    const savedBuildsArray = Object.entries(builds);
    return (
        <Card className='bg-secondary/30'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Database/> Builds Guardadas (Sim)</CardTitle>
                 <CardDescription>Configuraciones de atributos guardadas para cada clase durante esta sesión.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ScrollArea className="h-48 pr-4">
                    {savedBuildsArray.length > 0 ? (
                        savedBuildsArray.map(([claseId, build]) => (
                            <div key={claseId} className="mb-4 p-2 rounded-md bg-background/30">
                                <h4 className="font-bold text-primary">{build.nombre}</h4>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {atributosCanónicos.map(attr => (
                                        <Badge key={attr} variant="outline">
                                            {attr.substring(0,3).toUpperCase()}: {build.puntos[attr]}
                                        </Badge>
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
    )
}

export function ClassBuilder({ personaje, onClassChange, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild, onViewChange }: { 
    personaje: Personaje;
    onClassChange: (codex: EquipmentItem) => void;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
    onViewChange: (view: 'arena') => void;
}) {
    
    return (
        <div className="w-full max-w-6xl mx-auto">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                 <CardHeader>
                     <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div>
                            <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><UserCheck /> Banco de Pruebas de Clases</CardTitle>
                            <CardDescription>Carga planos de personaje para probar clases y la asignación de atributos por nivel.</CardDescription>
                        </div>
                        <Button variant="outline" className='shrink-0' onClick={() => onViewChange('arena')}><Swords className="mr-2"/> Ir a la Arena</Button>
                     </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1 space-y-4">
                        <PlayerStatusCard personaje={personaje} />
                        <CodexSelector personaje={personaje} onClassChange={onClassChange} />
                    </div>

                    <div className="md:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <AttributeManager 
                            personaje={personaje} 
                            onAttributeIncrease={onAttributeIncrease}
                            onResetAttributes={onResetAttributes}
                            onSaveBuild={onSaveBuild}
                            onLoadBuild={onLoadBuild}
                        />
                        <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
