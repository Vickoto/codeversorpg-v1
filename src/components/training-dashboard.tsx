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
import { SkillAcademy } from './skill-academy.prueba';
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
    return noviceBlueprint;
}

export function TrainingDashboard({ view: initialView, activeZone }: { 
    view: 'class-builder' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test' | 'skill-academy', 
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
        const newClassName = newClassCodex.id === 'codex-warrior-test' ? 'Guerrero' : 'Novato';
        
        const newBlueprint = newClassName === 'Guerrero' 
            ? JSON.parse(JSON.stringify(WARRIOR_TEST_BLUEPRINT))
            : JSON.parse(JSON.stringify(NOVICE_TEST_BLUEPRINT));

        // Transferencia de la memoria de builds
        setPersonaje(p => {
            if (!p) return newBlueprint; // Si no hay personaje anterior, carga el plano limpio
            newBlueprint.buildsGuardadas = p.buildsGuardadas; // Hereda la biblioteca de builds
            return newBlueprint;
        });

        notify({ title: `Clase Cambiada`, description: `Has cambiado al plano de ${newClassName}.` });
    }, [notify, setPersonaje]);

    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updatePersonajeState(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
            };
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
        });
    }, [updatePersonajeState]);

    const handleResetAttributes = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const baseAttributes = getBaseAttributesForClass(p.clase);
            const totalPointsFromLevels = 10;
            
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
            const spentPoints = savedPoints - basePoints;
            const totalPointsFromLevels = 10;
            
            notify({ title: "Build Cargada", description: `Tus atributos han sido reasignados desde la build guardada.` });

            const newState = { ...p, atributos: savedBuild.puntos, puntosDisponibles: totalPointsFromLevels - spentPoints };
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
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
            case 'skill-academy':
                return <SkillAcademy 
                    personaje={personaje} 
                    onClassChange={handleClassChange}
                />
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
