
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Swords, BookOpen, Check } from 'lucide-react';
import { ALL_TEST_CODEX } from '@/lib/data/test/codex_test';
import { Button } from './ui/button';
import { useState, useCallback, useEffect } from 'react';
import type { Personaje, EquipmentItem } from '@/lib/types';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';
import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA, CODEX_MAGO_PRUEBA, CODEX_SACERDOTE_PRUEBA, CODEX_GUARDABOSQUES_PRUEBA, CODEX_ASESINO_PRUEBA } from '@/lib/data/test/codex_test';
import { PlayerStatusCard } from './player-status-card';
import { recalculateStats } from '@/lib/stats';
import { useNotification } from '@/hooks/useNotification';


const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_SOUL,
    [CODEX_MAGO_PRUEBA.id]: MAGE_SOUL,
    [CODEX_GUERRERO_PRUEBA.id]: WARRIOR_SOUL,
    [CODEX_SACERDOTE_PRUEBA.id]: PRIEST_SOUL,
    [CODEX_GUARDABOSQUES_PRUEBA.id]: RANGER_SOUL,
    [CODEX_ASESINO_PRUEBA.id]: ASSASSIN_SOUL,
};


export function BattleSimulation() {
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const { notify } = useNotification();

    useEffect(() => {
        // Al montar, poseemos el maniquí con el alma de novato por defecto
        handleSoulChange(CODEX_NOVATO_PRUEBA, true);
    }, []);


    const handleSoulChange = useCallback((soulCodex: EquipmentItem, isInitial = false) => {
        const soulToPossess = SOUL_MAP[soulCodex.id];
        if (!soulToPossess) return;

        setPersonaje(p => {
             // El alma es la base, el maniquí solo provee el ID y el inventario de códices.
            const newCharacterBase: Partial<Personaje> = {
                ...JSON.parse(JSON.stringify(soulToPossess)),
                userId: MANNEQUIN_BLUEPRINT.userId,
                nombre: MANNEQUIN_BLUEPRINT.nombre,
                apodo: MANNEQUIN_BLUEPRINT.apodo,
                inventario: p?.inventario || MANNEQUIN_BLUEPRINT.inventario, // Conservar inventario entre cambios
                equipo: { // Resetear equipo pero mantener el nuevo códex
                    ...MANNEQUIN_BLUEPRINT.equipo,
                    codex: soulCodex,
                },
                buildsGuardadas: p?.buildsGuardadas || {}, // Conservar builds guardadas
            };
            
            const { stats } = recalculateStats(newCharacterBase as Personaje);
            newCharacterBase.statsDerivadas = stats;
            newCharacterBase.statsDerivadas.hpActual = stats.hpMax;

            if (!isInitial) {
                notify({ title: `Alma Canalizada: ${newCharacterBase.clase}` });
            }
            
            return newCharacterBase as Personaje;
        });

    }, [notify]);

    if (!personaje) {
        return null; 
    }

    return (
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full">
                    <CardHeader className="text-center">
                        <CardTitle className="text-4xl font-bold text-glow-primary flex items-center justify-center gap-4">
                            <Swords className="size-10" />
                            Arena de Simulación de Combate
                        </CardTitle>
                        <CardDescription className="text-lg">
                            Un crisol para probar la sinergia entre almas y acero.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="h-96 flex items-center justify-between p-6 gap-6">
                        {/* Maniquí del Héroe */}
                         <div className="w-1/3">
                            <PlayerStatusCard personaje={personaje} />
                         </div>

                        <p className="text-muted-foreground text-4xl font-bold">VS</p>

                        {/* Espacio para el Enemigo */}
                        <div className="w-1/3 h-full flex items-center justify-center border-2 border-dashed border-destructive/50 rounded-lg">
                             <p className="text-muted-foreground">Oponente...</p>
                        </div>

                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen className="text-primary" />
                            Santuario de Almas
                        </CardTitle>
                        <CardDescription>
                            Selecciona el alma que poseerá al Maniquí en esta simulación.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        {ALL_TEST_CODEX.map(codex => (
                            <Button
                                key={codex.id}
                                variant={personaje.equipo.codex?.id === codex.id ? 'default' : 'outline'}
                                onClick={() => handleSoulChange(codex)}
                                className="w-full justify-start text-left h-auto py-2"
                            >
                                {personaje.equipo.codex?.id === codex.id && <Check className="mr-2" />}
                                <div>
                                    <p className="font-bold">{codex.nombre.replace('(Prueba)', '').trim()}</p>
                                    <p className="text-xs text-muted-foreground">{codex.stats.info}</p>
                                </div>
                            </Button>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
