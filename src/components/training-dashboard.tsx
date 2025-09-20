/**
 * @fileOverview Este es el Orquestador de Simulación 2.0.
 * Carga "Planos" de personajes de prueba desde archivos dedicados para un aislamiento total.
 * Toda la lógica de la simulación se gestiona aquí.
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, EquipmentBonuses, Zone } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { NOVICE_TEST_BLUEPRINT } from '@/lib/data/test/personajes/novice_test';
import { WARRIOR_TEST_BLUEPRINT } from '@/lib/data/test/personajes/warrior_test';
import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA } from '@/lib/data/test/codex_test';

import { Header } from './header';
import { ClassBuilder } from './class-builder';
// ... (se necesitarán otras vistas a medida que se reconstruyan)

// --- Lógica de Carga de Planos ---
const getBlueprintForClass = (className: string): Personaje => {
    switch (className.toLowerCase()) {
        case 'warrior':
            return JSON.parse(JSON.stringify(WARRIOR_TEST_BLUEPRINT));
        case 'novice':
        default:
            return JSON.parse(JSON.stringify(NOVICE_TEST_BLUEPRINT));
    }
};

export function TrainingDashboard({ view: initialView, activeZone }: { 
    view: 'class-builder' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test', 
    activeZone: Zone | null 
}) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // --- Carga Inicial ---
    useEffect(() => {
        // En este nuevo modelo, cargamos el plano de novato directamente.
        // Ignoramos los datos del usuario real para un aislamiento completo.
        if (user) {
            setPersonaje(getBlueprintForClass('novice'));
            setIsLoading(false);
        }
    }, [user]);

    // --- Lógica de Personaje ---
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
        const newClassName = newClassCodex.class === 'any' ? 'novice' : newClassCodex.class;
        const newBlueprint = getBlueprintForClass(newClassName);
        setPersonaje(newBlueprint);
        notify({ title: `Plano Cargado: ${newClassName}`, description: "El personaje de prueba ha sido reemplazado con el nuevo plano." });
    }, [notify]);
    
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
        if (!personaje) return;
        const currentClassName = personaje.clase;
        const cleanBlueprint = getBlueprintForClass(currentClassName);
        
        if (personaje.puntosDisponibles === cleanBlueprint.puntosDisponibles) {
            notify({ variant: 'destructive', title: "Puntos ya Reseteados", description: `Ya tienes todos los puntos de atributo disponibles para tu nivel (${cleanBlueprint.puntosDisponibles}).` });
        } else {
            setPersonaje(cleanBlueprint);
            notify({ title: "Atributos Reseteados", description: "El plano original de la clase ha sido recargado." });
        }
    }, [personaje, notify]);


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
                    // Funciones de Guardar/Cargar Build se implementarán después si se requiere.
                    onSaveBuild={() => notify({title: "Función no implementada en este prototipo"})}
                    onLoadBuild={() => notify({title: "Función no implementada en este prototipo"})}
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
