
/**
 * @fileOverview El Crisol de Pruebas (v3.0).
 * Reconstruido desde los planos de la Edad de Oro, este es el orquestador
 * de simulación unificado para probar clases, builds, equipo y habilidades.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset, Habilidad, HabilidadAprendida, EquipmentBonuses } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { useNotification } from '@/hooks/useNotification';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Swords, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { PlayerStatusCard } from '@/components/player-status-card';
import { AttributeManager, CodexSelector, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';

import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';

import { INVENTARIO_PRUEBA_INICIAL } from '@/lib/data/test/inventario_test';
import { recalculateStats } from '@/lib/stats';
import { LOGROS } from '@/lib/data/logros/logros';

const SOULS: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL,
    'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL,
    'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL,
    'codex-assassin-test': ASSASSIN_SOUL,
};


export function TrainingDashboard() {
    const { user } = useAuth();
    const { notify } = useNotification();
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    const initializeMannequin = useCallback(() => {
        if (typeof window === 'undefined' || !user) return;

        try {
            const savedState = sessionStorage.getItem('trainingMannequin');
            if (savedState) {
                setPersonaje(JSON.parse(savedState));
            } else {
                const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
                const soul = NOVICE_SOUL;
                const possessedMannequin = { ...mannequin, ...soul, inventario: INVENTARIO_PRUEBA_INICIAL };
                const { stats } = recalculateStats(possessedMannequin);
                const finalMannequin = { ...possessedMannequin, statsDerivadas: stats };
                setPersonaje(finalMannequin);
                notify({ title: "Maniquí Inicializado", description: "Poseído por el alma del Novato." });
            }
        } catch (error) {
            console.error("Error al inicializar el maniquí:", error);
            sessionStorage.removeItem('trainingMannequin');
            // Fallback a un estado limpio
             const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
             const soul = NOVICE_SOUL;
             const possessedMannequin = { ...mannequin, ...soul, inventario: INVENTARIO_PRUEBA_INICIAL };
             const { stats } = recalculateStats(possessedMannequin);
             const finalMannequin = { ...possessedMannequin, statsDerivadas: stats };
             setPersonaje(finalMannequin);
        } finally {
            setIsLoading(false);
        }
    }, [user, notify]);

    useEffect(() => {
        initializeMannequin();
    }, [initializeMannequin]);

    useEffect(() => {
        if (personaje && !isLoading) {
            sessionStorage.setItem('trainingMannequin', JSON.stringify(personaje));
        }
    }, [personaje, isLoading]);

    const handleClassChange = useCallback((codex: EquipmentItem) => {
        setPersonaje(p => {
            if (!p) return null;
            const soulToPossess = SOULS[codex.id];
            if (!soulToPossess) {
                notify({ variant: 'destructive', title: 'Error de Posesión', description: 'El alma seleccionada está corrupta.' });
                return p;
            }
            
            const buildsGuardadas = p.buildsGuardadas; // Preservar memoria
            const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));

            let possessedMannequin = {
                ...mannequin,
                ...soulToPossess,
                inventario: p.inventario, // Mantener inventario actual
                buildsGuardadas: buildsGuardadas,
            };

            const { stats } = recalculateStats(possessedMannequin as Personaje);
            possessedMannequin = { ...possessedMannequin, statsDerivadas: stats };

            notify({ title: "Alma Cambiada", description: `El Maniquí ahora está poseído por: ${soulToPossess.clase}` });
            return possessedMannequin as Personaje;
        });
    }, [notify]);
    
    // Lógica de Atributos
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        setPersonaje(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
            };
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
        });
    }, []);

    const handleResetAttributes = useCallback(() => {
        setPersonaje(p => {
            if (!p) return null;
            const soul = SOULS[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL;
            const baseAttributes = soul.atributos;
            const totalPoints = p.nivel -1;
            const newState = { ...p, atributos: baseAttributes, puntosDisponibles: totalPoints };
            const { stats } = recalculateStats(newState as Personaje);
            notify({ title: 'Atributos Reseteados', description: 'Todos los puntos han sido devueltos.' });
            return { ...newState, statsDerivadas: stats };
        });
    }, [notify]);
    
    const handleSaveBuild = useCallback(() => {
         setPersonaje(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} - Build`,
                puntos: p.atributos,
            };
            notify({ title: "Build Guardada (Sim)", description: `Tu distribución para ${p.clase} ha sido memorizada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase as string]: currentBuild } };
        });
    }, [notify]);

    const handleLoadBuild = useCallback(() => {
       setPersonaje(p => {
            if (!p || !p.buildsGuardadas) return p;
            const savedBuild = p.buildsGuardadas[p.clase as string];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            const totalPointsInBuild = Object.values(savedBuild.puntos).reduce((sum, val) => sum + val, 0);
            const basePoints = Object.values((SOULS[p.equipo.codex?.id || ''] || NOVICE_SOUL).atributos || {}).reduce((sum, val) => sum + val, 0);
            const pointsToSpend = totalPointsInBuild - basePoints;

            if (p.puntosDisponibles < pointsToSpend) {
                 notify({ variant: 'destructive', title: "Puntos Insuficientes" });
                 return p;
            }
            
            const newState = { ...p, atributos: savedBuild.puntos, puntosDisponibles: (p.nivel - 1) - (pointsToSpend) };
            const { stats } = recalculateStats(newState);
            notify({ title: "Build Cargada (Sim)", description: `Tus atributos han sido reasignados.` });
            return { ...newState, statsDerivadas: stats };
        });
    }, [notify]);
    
     // Lógica de Equipo
    const handleEquipItem = useCallback((itemToEquip: EquipmentItem) => {
        setPersonaje(p => {
            if (!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));

            const slot = itemToEquip.type as keyof Personaje['equipo'];
            const currentItem = p_copy.equipo[slot];
            
            p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.id !== itemToEquip.id);
            if (currentItem) {
                p_copy.inventario.equipamiento.push(currentItem);
            }
            p_copy.equipo[slot] = itemToEquip;
            
            if (itemToEquip.type === 'armaDosManos') {
              if (p_copy.equipo.arma) { p_copy.inventario.equipamiento.push(p_copy.equipo.arma); p_copy.equipo.arma = null; }
              if (p_copy.equipo.escudo) { p_copy.inventario.equipamiento.push(p_copy.equipo.escudo); p_copy.equipo.escudo = null; }
            } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
              if (p_copy.equipo.armaDosManos) { p_copy.inventario.equipamiento.push(p_copy.equipo.armaDosManos); p_copy.equipo.armaDosManos = null; }
            }

            const { stats } = recalculateStats(p_copy);
            p_copy.statsDerivadas = stats;
            notify({ title: 'Equipo Simulado', description: `${itemToEquip.nombre} equipado.` });
            return p_copy;
        });
    }, [notify]);

    const handleUnequipItem = useCallback((slot: keyof Personaje['equipo']) => {
        setPersonaje(p => {
            if (!p) return null;
            const item = p.equipo[slot];
            if (!item) return p;

            let p_copy = JSON.parse(JSON.stringify(p));
            p_copy.equipo[slot] = null;
            p_copy.inventario.equipamiento.push(item);
            
            const { stats } = recalculateStats(p_copy);
            p_copy.statsDerivadas = stats;
            notify({ title: 'Equipo Desequipado', description: `${item.nombre} devuelto a la bolsa.` });
            return p_copy;
        });
    }, [notify]);
    
    const handleCheatGiveSet = useCallback((set: EquipmentItem[]) => {
        setPersonaje(p => {
            if(!p) return null;
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.inventario.equipamiento.push(...set);
            notify({ title: 'Set de Equipo Añadido', description: 'El nuevo set está en tu bolsa.' });
            return p_copy;
        });
    }, [notify]);

    // Lógica de Habilidades (declaraciones vacías por ahora)
    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => { notify({ title: 'Funcionalidad en Desarrollo' })}, [notify]);
    const handleUpgradeSkill = useCallback((skillId: string, amount: number) => { notify({ title: 'Funcionalidad en Desarrollo' })}, [notify]);
    const handleDowngradeSkill = useCallback((skillId: string) => { notify({ title: 'Funcionalidad en Desarrollo' })}, [notify]);
    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => { notify({ title: 'Funcionalidad en Desarrollo' })}, [notify]);
    const handleEquipSkill = useCallback((skill: HabilidadAprendida, slot: number) => { notify({ title: 'Funcionalidad en Desarrollo' })}, [notify]);
    const handleUnequipSkill = useCallback((slot: number) => { notify({ title: 'Funcionalidad en Desarrollo' })}, [notify]);

    if (isLoading || !personaje) {
        return <div className="flex min-h-screen flex-col items-center justify-center">...Cargando Crisol...</div>;
    }
    
    return (
        <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6">
            <div className="flex justify-between items-center mb-6">
                <div className='flex items-center gap-4'>
                    <Swords className="size-10 text-primary" />
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-glow-primary tracking-wider">Crisol de Pruebas</h1>
                        <p className="text-lg text-muted-foreground">Unifica el Banco de Clases, la Armería y la Academia de Habilidades.</p>
                    </div>
                </div>
                 <Link href="/" passHref>
                    <Button variant="outline">
                        <ArrowLeft className="mr-2"/> Volver a la Realidad
                    </Button>
                </Link>
            </div>
            
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Columna Izquierda: Status y Controles Principales */}
                <div className="lg:col-span-3 space-y-6">
                    <PlayerStatusCard personaje={personaje} />
                    <CodexSelector personaje={personaje} onClassChange={handleClassChange} />
                    <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                    <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                </div>

                {/* Columna Central: Armería */}
                <div className="lg:col-span-4">
                     <SimulationArmory 
                        personaje={personaje}
                        onEquipItem={handleEquipItem}
                        onUnequipItem={handleUnequipItem}
                        onCheatGiveSet={handleCheatGiveSet}
                    />
                </div>
                
                {/* Columna Derecha: Academia de Habilidades */}
                <div className="lg:col-span-5">
                    <SkillAcademy
                        personaje={personaje}
                        equipmentBonuses={equipmentBonuses}
                        onClassChange={handleClassChange}
                        onLearnSkill={handleLearnSkill}
                        onUpgradeSkill={handleUpgradeSkill}
                        onDowngradeSkill={handleDowngradeSkill}
                        onForgetSkill={handleForgetSkill}
                        onEquipSkill={handleEquipSkill}
                        onUnequipSkill={handleUnequipSkill}
                        onViewChange={()=>{}}
                    />
                </div>
            </div>
        </div>
    );
}

