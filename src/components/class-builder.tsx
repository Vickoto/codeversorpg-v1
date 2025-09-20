
'use client';

import { useState } from 'react';
import type { Personaje, EquipmentItem } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ALL_CODEX, CODEX_DEL_NOVATO } from '@/lib/data/items/equipment';
import { useNotification } from '@/hooks/useNotification';
import { PlayerStatusCard } from './player-status-card';
import { HardDrive, Download, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const ALL_CLASSES_CODEX = ALL_CODEX;

type ClassBuilderProps = {
    personaje: Personaje;
    updatePersonaje: (updater: (p: Personaje) => Personaje) => void;
};

export function ClassBuilder({ personaje, updatePersonaje }: ClassBuilderProps) {
    const { notify } = useNotification();
    const router = useRouter();
    const [selectedCodexId, setSelectedCodexId] = useState<string>(personaje.equipo.codex?.id || CODEX_DEL_NOVATO.id);

    const handleClassChange = (codexId: string) => {
        setSelectedCodexId(codexId);
        const selectedCodex = ALL_CLASSES_CODEX.find(c => c.id === codexId);

        if (!selectedCodex) return;

        updatePersonaje(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.equipo.codex = selectedCodex;
            p_copy.clase = selectedCodex.class === 'any' ? 'Novato' : selectedCodex.class;
            
            // Lógica de reseteo de puntos si se cambia a una clase avanzada
            // (Esto debería estar en un hook o servicio más adelante)
            
            notify({
                title: 'Clase Cambiada',
                description: `Has cambiado a la clase ${p_copy.clase}.`
            });

            return p_copy;
        });
    };
    
    const handleSaveBuild = () => {
         updatePersonaje(p => {
            if (!p) return p;
            const currentBuild = {
                nombre: `${p.clase} - ${new Date().toLocaleDateString()}`,
                puntos: p.atributos,
            };
            notify({ title: "Build Guardada", description: `Tu distribución de atributos para ${p.clase} ha sido guardada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    };

    const handleLoadBuild = () => {
        updatePersonaje(p => {
            if (!p) return p;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            notify({ title: "Build Cargada", description: `Tus atributos han sido reasignados.` });
            return { ...p, atributos: savedBuild.puntos };
        });
    };

    return (
        <Card className="w-full max-w-4xl bg-black/30 backdrop-blur-sm border-white/10">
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
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold">Selección de Clase</h3>
                    <Select onValueChange={handleClassChange} defaultValue={selectedCodexId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecciona un Códex del Alma" />
                        </SelectTrigger>
                        <SelectContent>
                            {ALL_CLASSES_CODEX.map(codex => (
                                <SelectItem key={codex.id} value={codex.id}>
                                    {codex.nombre}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    
                    <h3 className="text-xl font-semibold mt-6">Gestión de Builds</h3>
                    <div className="space-y-2">
                        <Button onClick={handleSaveBuild} className="w-full">
                            <HardDrive className="mr-2" /> Guardar Build Actual para "{personaje.clase}"
                        </Button>
                        <Button onClick={handleLoadBuild} variant="secondary" className="w-full">
                            <Download className="mr-2" /> Cargar Build para "{personaje.clase}"
                        </Button>
                    </div>
                </div>
                
                <div className="space-y-4">
                     <h3 className="text-xl font-semibold">Estado del Personaje</h3>
                     <PlayerStatusCard personaje={personaje} />
                     {personaje.buildsGuardadas[personaje.clase] && (
                        <Card className="bg-secondary/30">
                            <CardHeader className="p-4">
                                <CardTitle className="text-lg">Build Guardada para {personaje.clase}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-0 text-sm">
                                <ul>
                                    {Object.entries(personaje.buildsGuardadas[personaje.clase].puntos).map(([attr, value]) => (
                                        <li key={attr} className="flex justify-between">
                                            <span className="capitalize">{attr}</span>
                                            <span className="font-mono">{value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                     )}
                </div>
            </CardContent>
        </Card>
    );
}
