/**
 * @fileOverview Este es el Orquestador de Simulación 2.0.
 * Carga "Planos" de personajes de prueba desde archivos dedicados para un aislamiento total.
 * Toda la lógica de la simulación se gestiona aquí.
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, EquipmentBonuses, Zone, AttributeBuildPreset } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { NOVICE_TEST_BLUEPRINT } from '@/lib/data/test/personajes/novice_test';
import { WARRIOR_TEST_BLUEPRINT } from '@/lib/data/test/personajes/warrior_test';
import { ALL_TEST_CODEX, CODEX_GUERRERO_PRUEBA } from '@/lib/data/test/codex_test';
import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { ALL_PROLOGUE_MONSTERS } from '@/lib/data/monsters';


// --- Lógica de Carga de Planos ---
const getBaseAttributesForClass = (className: string): Personaje['atributos'] => {
    switch (className.toLowerCase()) {
        case 'guerrero':
            return { fuerza: 15, agilidad: 7, destreza: 8, inteligencia: 3, vitalidad: 12, constitucion: 10, suerte: 5 };
        case 'novato':
        default:
            return { fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5, vitalidad: 5, constitucion: 5, suerte: 5 };
    }
}

const getEmptyTrainingPersonaje = (): Personaje => {
    const noviceBlueprint = JSON.parse(JSON.stringify(NOVICE_TEST_BLUEPRINT));
    noviceBlueprint.inventario.equipamiento = JSON.parse(JSON.stringify(ALL_TEST_CODEX));
    return noviceBlueprint;
}

export function TrainingDashboard({ view: initialView, activeZone }: { 
    view: 'class-builder' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test', 
    activeZone: Zone | null 
}) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            setPersonaje(getEmptyTrainingPersonaje());
            setIsLoading(false);
        }
    }, [user]);

    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje | null) => {
        setPersonaje(p => {
            if (!p) return null;
            const updated = updater(p);
            if (!updated) return p;
            const { stats } = recalculateStats(updated);
            return { ...updated, statsDerivadas: stats };
        });
    }, []);
    
    const handleClassChange = useCallback((newClassCodex: EquipmentItem) => {
        updatePersonajeState(p => {
            if (!p) return null;

            const newClassName = newClassCodex.id === 'codex-warrior-test' ? 'Guerrero' : 'Novato';
            const oldBaseAttributes = getBaseAttributesForClass(p.clase);
            const newBaseAttributes = getBaseAttributesForClass(newClassName);
            
            let puntosGastados = 0;
            for (const attr in p.atributos) {
                const key = attr as keyof Personaje['atributos'];
                puntosGastados += (p.atributos[key] - oldBaseAttributes[key]);
            }
            
            const newAttributes = { ...newBaseAttributes };
            let puntosParaReasignar = puntosGastados;
            
            for (const attr in newAttributes) {
                 const key = attr as keyof Personaje['atributos'];
                 newAttributes[key] += puntosParaReasignar;
                 puntosParaReasignar = 0; // Simple re-add for now
            }

            const newBlueprint = newClassName === 'Guerrero' ? WARRIOR_TEST_BLUEPRINT : NOVICE_TEST_BLUEPRINT;
            
            return {
                ...JSON.parse(JSON.stringify(newBlueprint)),
                puntosDisponibles: p.nivel - 1 + (p.puntosDisponibles - puntosGastados),
                atributos: newAttributes,
                equipo: { ...newBlueprint.equipo, codex: newClassCodex },
            };
        });
        notify({ title: `Clase Cambiada`, description: `Has cambiado al plano de ${newClassCodex.nombre}.` });
    }, [notify, updatePersonajeState]);

    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updatePersonajeState(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            return {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
            };
        });
    }, [updatePersonajeState]);

    const handleResetAttributes = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const baseAttributes = getBaseAttributesForClass(p.clase);
            const totalPointsFromLevels = p.nivel > 1 ? (p.nivel -1) + 1 : 1;
            
            notify({ title: "Atributos Reseteados", description: "Tus puntos han sido devueltos." });

            return {
                ...p,
                atributos: baseAttributes,
                puntosDisponibles: totalPointsFromLevels,
            };
        });
    }, [notify, updatePersonajeState]);

    const handleSaveBuild = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} Build - ${new Date().toLocaleDateString()}`,
                puntos: p.atributos,
            };
            notify({ title: "Build Guardada", description: `Tu distribución de atributos para ${p.clase} ha sido guardada en la simulación.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    }, [notify, updatePersonajeState]);
    
    const handleLoadBuild = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }

            const basePoints = Object.values(getBaseAttributesForClass(p.clase)).reduce((a, b) => a + b, 0);
            const savedPoints = Object.values(savedBuild.puntos).reduce((a, b) => a + b, 0);
            const pointsFromLevels = p.nivel > 1 ? (p.nivel -1) + 1 : 1;
            const spentPoints = savedPoints - basePoints;
            
            notify({ title: "Build Cargada", description: `Tus atributos han sido reasignados desde la build guardada.` });

            return { ...p, atributos: savedBuild.puntos, puntosDisponibles: pointsFromLevels - spentPoints };
        });
    }, [notify, updatePersonajeState]);

    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Cargando Universo de Simulación...</p>
            </div>
        );
    }
    
    const renderView = () => {
        switch (initialView) {
            case 'class-builder':
                 return <ClassBuilder 
                    personaje={personaje}
                    onEquipCodex={handleClassChange}
                    onAttributeIncrease={handleAttributeIncrease}
                    onResetAttributes={handleResetAttributes}
                    onSaveBuild={handleSaveBuild}
                    onLoadBuild={handleLoadBuild}
                 />;
            default:
                return (
                    <div className="text-center">
                        <h1 className="text-2xl font-bold">Vista de Simulación: '{initialView}'</h1>
                        <p className="text-muted-foreground">Esta vista aún no ha sido reconstruida bajo el nuevo protocolo.</p>
                    </div>
                );
        }
    }

    return (
        <>
            <Header personaje={personaje} onNameChange={()=>{}} onApodoChange={()=>{}} onAvatarChange={()=>{}} onBannerChange={()=>{}} isTrainingMode={true} />
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
                {renderView()}
            </main>
        </>
    );
}
