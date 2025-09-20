/**
 * @fileOverview Orquestador de Simulación 4.0: Protocolo Pizarra en Blanco.
 * Carga únicamente el Maniquí base. Toda la lógica de clases y habilidades ha sido purgada.
 * Espera nuevas directivas del Arquitecto para reconstruir.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';

import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { SkillAcademy } from './skill-academy.prueba';
import { GameHub } from './game-hub';


export function TrainingDashboard({ view: initialView, activeZone }: { 
    view: 'class-builder' | 'skill-academy' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test',
    activeZone?: any;
}) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            // Carga el maniquí base al iniciar.
            setPersonaje(JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT)));
            setIsLoading(false);
        }
    }, [user]);

    // Las funciones de lógica de habilidades están vacías, esperando ser reconstruidas.
    const handleSoulPossession = useCallback((soulCodex: EquipmentItem) => {
        notify({ variant: 'destructive', title: "Sistema Desconectado", description: "La lógica de cambio de almas ha sido purgada y espera reconstrucción." });
    }, [notify]);
    
    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
         notify({ variant: 'destructive', title: "Sistema Desconectado", description: "La lógica de aprendizaje de habilidades ha sido purgada." });
    }, [notify]);
    
    const handleUpgradeSkill = useCallback((skillId: string) => {
        notify({ variant: 'destructive', title: "Sistema Desconectado", description: "La lógica de mejora de habilidades ha sido purgada." });
    }, [notify]);

    const handleDowngradeSkill = useCallback((skillId: string) => {
         notify({ variant: 'destructive', title: "Sistema Desconectado", description: "La lógica de mejora de habilidades ha sido purgada." });
    }, [notify]);

    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {
        notify({ variant: 'destructive', title: "Sistema Desconectado", description: "La lógica de olvido de habilidades ha sido purgada." });
    }, [notify]);

    const handleEquipSkill = useCallback((skillToEquip: HabilidadAprendida, slot: number) => {
        notify({ variant: 'destructive', title: "Sistema Desconectado", description: "La lógica de equipar habilidades ha sido purgada." });
    }, [notify]);

    const handleUnequipSkill = useCallback((slot: number) => {
        notify({ variant: 'destructive', title: "Sistema Desconectado", description: "La lógica de equipar habilidades ha sido purgada." });
    }, [notify]);

    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Invocando Maniquí de Simulación...</p>
            </div>
        );
    }
    
    const renderView = () => {
        switch (initialView) {
            case 'class-builder':
                 return <ClassBuilder 
                    personaje={personaje}
                    onEquipCodex={handleSoulPossession}
                    onAttributeIncrease={() => {}}
                    onResetAttributes={() => {}}
                    onSaveBuild={() => {}}
                    onLoadBuild={() => {}}
                 />;
            case 'skill-academy':
                return <SkillAcademy 
                    personaje={personaje} 
                    onClassChange={handleSoulPossession}
                    onLearnSkill={handleLearnSkill}
                    onUpgradeSkill={handleUpgradeSkill}
                    onForgetSkill={handleForgetSkill}
                    onDowngradeSkill={handleDowngradeSkill}
                    onEquipSkill={handleEquipSkill}
                    onUnequipSkill={handleUnequipSkill}
                />
            case 'hub':
                 return <GameHub onOpenGuide={() => {}} />;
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
