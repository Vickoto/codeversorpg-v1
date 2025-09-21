
/**
 * @fileOverview Orquestador de Simulación 18.0: Reversión de Emergencia.
 * Se restaura la lógica anterior a la purga. El dashboard vuelve a ser el
 * orquestador principal que gestiona las vistas de ClassBuilder, SkillAcademy y Arena.
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, BattleLogEntry, EquipmentBonuses, Zone } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';

import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';

import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA, CODEX_MAGO_PRUEBA, CODEX_SACERDOTE_PRUEBA, CODEX_GUARDABOSQUES_PRUEBA, CODEX_ASESINO_PRUEBA } from '@/lib/data/test/codex_test';

import { ALL_NOVICE_SKILLS } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS } from '@/lib/data/skills/assassin';
import { ALL_CLASS_SETS } from '@/lib/data/test/sets';

import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { SkillAcademy } from './skill-academy';
import { AdvancedBattleArena } from './advanced-battle-arena';
import { SimulationArmory } from './simulation-armory';
import { ShopHub } from './shop-hub';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { TravelSystem } from './travel-system';
import { InventoryHub } from './inventory-hub';
import { EquipmentHub } from './equipment-hub';

const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_SOUL,
    [CODEX_MAGO_PRUEBA.id]: MAGE_SOUL,
    [CODEX_GUERRERO_PRUEBA.id]: WARRIOR_SOUL,
    [CODEX_SACERDOTE_PRUEBA.id]: PRIEST_SOUL,
    [CODEX_GUARDABOSQUES_PRUEBA.id]: RANGER_SOUL,
    [CODEX_ASESINO_PRUEBA.id]: ASSASSIN_SOUL,
};


type View = 'class-builder' | 'skill-academy' | 'arena' | 'battle' | 'battle-simulation' | 'equipment' | 'inventory' | 'shop-test' | 'crafting-test' | 'travel';

type TrainingDashboardProps = {
    view?: View;
    activeZone?: Zone | null;
}

export function TrainingDashboard({ view: initialView = 'class-builder', activeZone: initialZone = null }: TrainingDashboardProps) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [currentView, setCurrentView] = useState<View>(initialView);
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    
    const updateCharacter = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(p => {
            if (!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));
            if (!p_copy.habilidadesPasivasEquipadas) p_copy.habilidadesPasivasEquipadas = [];
            return updater(p_copy);
        });
    }, []);
    
    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    const persistState = (p: Personaje) => {
        sessionStorage.setItem('trainingPersonaje', JSON.stringify(p));
    };

    useEffect(() => {
        if (user) {
            const savedState = sessionStorage.getItem('trainingPersonaje');
            if (savedState) {
                setPersonaje(JSON.parse(savedState));
            } else {
                const soulToPossess = SOUL_MAP[CODEX_NOVATO_PRUEBA.id];
                const newCharacterBase = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess };
                const { stats } = recalculateStats(newCharacterBase as Personaje);
                newCharacterBase.statsDerivadas = stats;
                setPersonaje(newCharacterBase as Personaje);
            }
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (personaje && !isLoading) {
            persistState(personaje);
        }
    }, [personaje, isLoading]);
    
    const handleClassChange = useCallback((codex: EquipmentItem) => {
        updateCharacter(p => {
            const soulToPossess = SOUL_MAP[codex.id];
            if (!soulToPossess) return p;

            const savedBuilds = p.buildsGuardadas;

            let newCharacterBase: Partial<Personaje> = {
                ...MANNEQUIN_BLUEPRINT,
                ...soulToPossess,
                userId: MANNEQUIN_BLUEPRINT.userId,
                nombre: MANNEQUIN_BLUEPRINT.nombre,
                apodo: MANNEQUIN_BLUEPRINT.apodo,
                inventario: p.inventario,
                equipo: { ...MANNEQUIN_BLUEPRINT.equipo, codex },
                buildsGuardadas: savedBuilds,
                habilidadesPasivasEquipadas: [],
            };

            const { stats } = recalculateStats(newCharacterBase as Personaje);
            newCharacterBase.statsDerivadas = stats;
            
            notify({ title: `Alma Cambiada a: ${soulToPossess.clase}` });
            return newCharacterBase as Personaje;
        });
    }, [updateCharacter, notify]);

    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updateCharacter(p => {
            if (p.puntosDisponibles <= 0) return p;
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
            };
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
        });
    }, [updateCharacter]);
    
    const handleResetAttributes = useCallback(() => {
        updateCharacter(p => {
            const soulToPossess = SOUL_MAP[p.equipo.codex!.id];
            if (!soulToPossess) return p;
            
            const totalPoints = (p.nivel - 1);
            
            notify({ title: "Atributos Reseteados", description: `Has recuperado ${totalPoints} puntos.` });
            
            const newState = {
                ...p,
                puntosDisponibles: totalPoints,
                atributos: { ...soulToPossess.atributos! },
            };
            
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
        });
    }, [updateCharacter, notify]);

    const handleSaveBuild = useCallback(() => {
        updateCharacter(p => {
            const build = {
                nombre: `${p.clase} - Lv ${p.nivel}`,
                puntos: p.atributos,
            };
            notify({ title: 'Build Guardada', description: `Configuración para ${p.clase} guardada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: build } };
        });
    }, [updateCharacter, notify]);
    
    const handleLoadBuild = useCallback(() => {
        updateCharacter(p => {
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: 'Error', description: 'No tienes build guardada para esta clase.' });
                return p;
            }
            
            const { stats } = recalculateStats({ ...p, atributos: savedBuild.puntos });
            notify({ title: 'Build Cargada', description: `Atributos para ${p.clase} restaurados.` });
            return { ...p, atributos: savedBuild.puntos, statsDerivadas: stats };
        });
    }, [updateCharacter, notify]);
    
    const onViewChange = useCallback((view: 'arena' | 'class-builder' | 'skill-academy') => {
        setCurrentView(view);
    }, []);

    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Invocando Maniquí de Simulación...</p>
            </div>
        );
    }
    
    const renderView = () => {
        switch(currentView) {
            case 'arena':
                 return <AdvancedBattleArena personaje={personaje} onStartBattle={() => {}} onViewChange={onViewChange} />;
            case 'skill-academy':
                return <SkillAcademy personaje={personaje} equipmentBonuses={equipmentBonuses} onClassChange={handleClassChange} onLearnSkill={()=>{}} onUpgradeSkill={()=>{}} onEquipSkill={()=>{}} onForgetSkill={()=>{}} onDowngradeSkill={()=>{}} onUnequipSkill={()=>{}} onViewChange={onViewChange}/>;
            default:
                return <ClassBuilder personaje={personaje} onClassChange={handleClassChange} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} onViewChange={onViewChange}/>;
        }
    }

    return (
        <div className="w-full h-screen flex flex-col">
            <Header personaje={personaje} onNameChange={()=>{}} onApodoChange={()=>{}} onAvatarChange={()=>{}} onBannerChange={()=>{}} isTrainingMode={true} />
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
                {renderView()}
            </main>
        </div>
    );
}
