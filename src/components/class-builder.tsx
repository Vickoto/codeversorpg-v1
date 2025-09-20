'use client';

import type { Personaje, EquipmentItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCheck, BookOpen, PlusCircle, RotateCcw, Save, Download, ArrowLeft } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { PlayerStatusCard } from './player-status-card';
import Link from 'next/link';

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
                <div className="flex justify-between items-center">
                    <CardDescription>Puntos de Atributo: {personaje.puntosDisponibles}</CardDescription>
                    <div className="flex gap-2">
                        <Button onClick={onSaveBuild} size="sm" variant="outline"><Save className='mr-2'/> Guardar</Button>
                        <Button onClick={onLoadBuild} size="sm"><Download className='mr-2'/> Cargar</Button>
                         <Button onClick={onResetAttributes} size="sm" variant="destructive"><RotateCcw className='mr-2'/> Reset</Button>
                    </div>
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

export function ClassBuilder({ personaje, onEquipCodex, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: { 
    personaje: Personaje;
    onEquipCodex: (codex: EquipmentItem) => void;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) {

    const availableCodex = personaje.inventario.equipamiento.filter(item => item.type === 'codex');

    return (
        <div className="w-full max-w-4xl mx-auto">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                 <CardHeader>
                     <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div>
                            <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><UserCheck /> Banco de Pruebas de Clases 2.0</CardTitle>
                            <CardDescription>Carga planos de personaje para probar clases y atributos.</CardDescription>
                        </div>
                        <Link href="/hub" passHref>
                           <Button variant="outline"><ArrowLeft className="mr-2"/> Volver al Hub</Button>
                        </Link>
                     </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <PlayerStatusCard personaje={personaje} />
                        <AttributeManager 
                            personaje={personaje} 
                            onAttributeIncrease={onAttributeIncrease}
                            onResetAttributes={onResetAttributes}
                            onSaveBuild={onSaveBuild}
                            onLoadBuild={onLoadBuild}
                        />
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-center">Códices de Prueba Disponibles</h3>
                        <ScrollArea className="h-[400px] p-4 border-2 border-dashed border-secondary rounded-lg">
                             <div className="space-y-3">
                                {availableCodex.length > 0 ? (
                                    availableCodex.map(codex => (
                                        <Card key={codex.id} className="bg-secondary/40">
                                            <CardContent className="p-4 flex justify-between items-center">
                                                <div>
                                                    <p className="font-bold text-lg flex items-center gap-2"><BookOpen/> {codex.nombre}</p>
                                                </div>
                                                <Button onClick={() => onEquipCodex(codex)} disabled={personaje.equipo.codex?.id === codex.id}>
                                                    {personaje.equipo.codex?.id === codex.id ? 'Equipado' : 'Equipar'}
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    ))
                                ) : (
                                    <p className="text-muted-foreground text-center pt-8">No tienes Códices en tu inventario de pruebas.</p>
                                )}
                            </div>
                        </ScrollArea>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
