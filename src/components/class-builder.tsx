

'use client';

import { useState } from 'react';
import type { Personaje } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ALL_CODEX, CODEX_DEL_NOVATO } from '@/lib/data/items/equipment';
import { PlayerStatusCard } from './player-status-card';
import { HardDrive, Download, ArrowLeft, PlusCircle, RotateCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Separator } from './ui/separator';

const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];

const AttributeManager = ({ personaje, onAttributeIncrease, onResetAttributes }: { personaje: Personaje, onAttributeIncrease: (attr: keyof Personaje['atributos']) => void, onResetAttributes: () => void }) => {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center">
                <h4 className="text-lg font-semibold">Atributos Primarios</h4>
                <div className='flex items-center gap-2'>
                    <Button variant="outline" size="sm" onClick={onResetAttributes}>
                        <RotateCcw className="mr-2 size-3"/> Resetear
                    </Button>
                    <span className="text-sm font-bold text-primary">Puntos Job: {personaje.job.puntosJob}</span>
                </div>
            </div>
             {atributosCanónicos.map((attr) => (
                <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-secondary/30">
                    <span className="font-semibold capitalize">{attr}</span>
                    <div className="flex items-center gap-4">
                        <span className="text-primary font-bold text-lg w-8 text-center">
                            {personaje.atributos[attr] || 0}
                        </span>
                        <Button 
                            size="icon" 
                            className="size-7" 
                            disabled={personaje.job.puntosJob === 0}
                            onClick={() => onAttributeIncrease(attr)}
                        >
                            <PlusCircle className="size-4" />
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    );
};


type ClassBuilderProps = {
    personaje: Personaje;
    handleClassChange: (codexId: string) => void;
    handleSaveBuild: () => void;
    handleLoadBuild: () => void;
    handleAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    handleResetAttributes: () => void;
};

export function ClassBuilder({ 
    personaje, 
    handleClassChange,
    handleSaveBuild,
    handleLoadBuild,
    handleAttributeIncrease,
    handleResetAttributes,
}: ClassBuilderProps) {
    const router = useRouter();
    const [selectedCodexId, setSelectedCodexId] = useState<string>(personaje.equipo.codex?.id || CODEX_DEL_NOVATO.id);

    const onCodexSelectionChange = (codexId: string) => {
        setSelectedCodexId(codexId);
        handleClassChange(codexId);
    }

    return (
        <Card className="w-full max-w-5xl bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                 <div className="flex justify-between items-center">
                    <div>
                        <CardTitle className="text-3xl text-glow-primary">Banco de Pruebas de Clases</CardTitle>
                        <CardDescription>Cambia de clase y gestiona tus builds de atributos.</CardDescription>
                    </div>
                    <Button variant="outline" onClick={() => router.push('/hub')}>
                        <ArrowLeft className="mr-2" /> Volver al Hub
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Columna 1: Selección y Builds */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold">Selección de Clase</h3>
                    <Select onValueChange={onCodexSelectionChange} defaultValue={selectedCodexId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecciona un Códex del Alma" />
                        </SelectTrigger>
                        <SelectContent>
                            {ALL_CODEX.map(codex => (
                                <SelectItem key={codex.id} value={codex.id}>
                                    {codex.nombre}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    
                    <Separator className="my-6" />

                    <h3 className="text-xl font-semibold">Gestión de Builds</h3>
                    <div className="space-y-2">
                        <Button onClick={handleSaveBuild} className="w-full">
                            <HardDrive className="mr-2" /> Guardar Build para "{personaje.clase}"
                        </Button>
                        <Button onClick={handleLoadBuild} variant="secondary" className="w-full">
                            <Download className="mr-2" /> Cargar Build para "{personaje.clase}"
                        </Button>
                    </div>

                    {personaje.buildsGuardadas[personaje.clase] && (
                        <Card className="bg-secondary/30 mt-4">
                            <CardHeader className="p-3">
                                <CardTitle className="text-base">Build Guardada para {personaje.clase}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-3 pt-0 text-xs">
                                <ul className='space-y-1'>
                                    {Object.entries(personaje.buildsGuardadas[personaje.clase].puntos).map(([attr, value]) => (
                                        <li key={attr} className="flex justify-between">
                                            <span className="capitalize text-muted-foreground">{attr}</span>
                                            <span className="font-mono">{value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                     )}
                </div>
                
                {/* Columna 2: Atributos */}
                <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} />

                {/* Columna 3: Status */}
                <div className="space-y-4">
                     <h3 className="text-xl font-semibold">Estado del Personaje</h3>
                     <PlayerStatusCard personaje={personaje} />
                </div>
            </CardContent>
             <CardFooter>
                <p className="text-xs text-muted-foreground">Este es un entorno de simulación. Los cambios no afectarán a tu personaje principal.</p>
            </CardFooter>
        </Card>
    );
}
