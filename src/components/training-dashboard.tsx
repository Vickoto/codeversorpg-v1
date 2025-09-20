/**
 * @fileOverview Orquestador de Simulación 3.0: Protocolo Maniquí.
 * Carga un Maniquí base y lo transforma al equipar un "Alma" (Códex de prueba).
 * La lógica está completamente aislada del mundo real.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { CODEX_NOVATO_PRUEBA } from '@/lib/data/test/codex_test';
import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { SkillAcademy } from './skill-academy.prueba';

import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/test/skills/novice_skills';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from '@/lib/data/skills/warrior';

// Mapa de Almas: Asocia un ID de Códex a los datos de una clase.
const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_SOUL,
    // Aquí se añadirán las almas del Guerrero y Mago en el futuro.
};

// Mapa de Grimorios: Asocia un jobId a sus habilidades.
const SKILL_CHOICE_MAP: Record<string, Record<number, Habilidad[]>> = {
    'novice': NOVICE_SKILL_CHOICES,
    'warrior': WARRIOR_SKILL_CHOICES,
};

const ALL_SKILLS_MAP: Record<string, Habilidad[]> = {
    'novice': ALL_NOVICE_SKILLS,
    'warrior': ALL_WARRIOR_SKILLS,
};

export function TrainingDashboard({ view: initialView }: { 
    view: 'class-builder' | 'skill-academy' | 'equipment' | 'inventory' | 'battle' | 'travel' | 'shop-test' | 'crafting-test', 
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

    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje | null) => {
        setPersonaje(p => {
            if (!p) return null;
            const updated = updater(p);
            if (!updated) return p;
            const { stats } = recalculateStats(updated);
            return { ...updated, statsDerivadas: stats };
        });
    }, []);
    
    const handleSoulPossession = useCallback((soulCodex: EquipmentItem) => {
        const soulData = SOUL_MAP[soulCodex.id];
        if (!soulData) {
            notify({ variant: 'destructive', title: "Alma Desconocida", description: "Este Códex no tiene un alma de prueba asociada." });
            return;
        }

        // El alma "posee" al maniquí.
        setPersonaje(currentMannequin => {
            if (!currentMannequin) return null;
            const possessedMannequin = {
                ...JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT)), // Empezar siempre desde el maniquí limpio
                ...soulData, // Aplicar los datos del alma
                equipo: { ...MANNEQUIN_BLUEPRINT.equipo, codex: soulCodex }, // Equipar el alma
                inventario: currentMannequin.inventario, // Mantener el inventario
                nombre: `${soulData.clase} Maniquí`,
                apodo: currentMannequin.apodo,
                avatarUrl: soulData.avatarUrl || currentMannequin.avatarUrl,
                imageHint: soulData.imageHint || currentMannequin.imageHint,
            };
            
            const { stats } = recalculateStats(possessedMannequin as Personaje);
            possessedMannequin.statsDerivadas = stats;

            notify({ title: `Posesión Completa`, description: `El Maniquí ahora está poseído por el alma de: ${soulData.clase}.` });
            return possessedMannequin as Personaje;
        });
    }, [notify]);
    
    // Las funciones de lógica de habilidad (handleLearnSkill, etc.) se reconstruirán aquí
    // cuando empecemos a forjar las habilidades para la primera clase (Novato).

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
                    onLearnSkill={() => {}}
                    onUpgradeSkill={() => {}}
                    onEquipSkill={() => {}}
                    onForgetSkill={() => {}}
                    onDowngradeSkill={() => {}}
                    onUnequipSkill={() => {}}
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
