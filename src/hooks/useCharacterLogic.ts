/**
 * @fileOverview Papiro de Lógica del Personaje (Simulación).
 * Este hook encapsula toda la lógica de estado del personaje para el Maniquí.
 * v209.0: Se actualiza la inicialización para usar el `NovatoSoul` canónico.
 * v601.0: Se refactoriza `handleLevelChange` para aceptar 'jobLevel'.
 */

'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset, Habilidad, HabilidadAprendida, EquipmentBonuses, Enemy, BattleLogEntry, InventoryItem, DamageType, RecalculatedStats } from '@/lib/types';
import { useNotification } from '@/hooks/use-toast';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NovatoSoul } from '@/lib/data/souls/novato_soul'; // Importamos el alma canónica
import { SOULS } from '@/lib/data/test/personajes/souls';
import { INVENTARIO_PRUEBA_INICIAL } from '@/lib/data/test/inventario_test';
import { recalculateStats } from '@/lib/stats';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';

export function useCharacterLogic(initialData?: Personaje | null) {
    const { notify } = useNotification();
    const [personaje, setPersonaje] = useState<Personaje | null>(initialData || null);
    const [isLoading, setIsLoading] = useState(true);

    const { stats: recalculatedStats, bonuses: totalBonuses, totalAttributes, breakdown } = useMemo((): RecalculatedStats & { bonuses: any } => {
        if (!personaje) {
            const initialRecalc = recalculateStats(MANNEQUIN_BLUEPRINT, ALL_SKILLS_MAP);
            return { ...initialRecalc, bonuses: {} };
        }
        return recalculateStats(personaje, ALL_SKILLS_MAP);
    }, [personaje]);

    const personajeConStats = useMemo(() => {
        if (!personaje) return null;
        let final = { ...personaje, statsDerivadas: recalculatedStats, nombre: personaje.clase };
        if (final.statsDerivadas.hpActual > final.statsDerivadas.hpMax) {
            final.statsDerivadas.hpActual = final.statsDerivadas.hpMax;
        }
        return final;
    }, [personaje, recalculatedStats]);


    const initializeMannequin = useCallback(() => {
        if (typeof window === 'undefined' || initialData) return;
        try {
            const savedState = sessionStorage.getItem('trainingMannequin');
            if (savedState) {
                const parsedState = JSON.parse(savedState);
                setPersonaje(parsedState);
            } else {
                const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
                // Usamos el nuevo NovatoSoul canónico
                const soul = NovatoSoul; 
                const possessedMannequin = { ...mannequin, ...soul, inventario: INVENTARIO_PRUEBA_INICIAL };
                setPersonaje(possessedMannequin as Personaje);
            }
        } catch (error) {
            console.error("Error al inicializar el maniquí:", error);
            sessionStorage.removeItem('trainingMannequin');
        } finally {
            setIsLoading(false);
        }
    }, [initialData]);

    useEffect(() => {
        if (!initialData) {
            initializeMannequin();
        } else {
            setPersonaje(initialData);
            setIsLoading(false);
        }
    }, [initializeMannequin, initialData]);

    useEffect(() => {
        if (personajeConStats && !isLoading && !initialData) { // Solo guarda en sessionStorage si no es el mundo real
             const currentSessionData = sessionStorage.getItem('trainingMannequin');
             if(JSON.stringify(personajeConStats) !== currentSessionData) {
                sessionStorage.setItem('trainingMannequin', JSON.stringify(personajeConStats));
             }
        }
    }, [personajeConStats, isLoading, initialData]);
    
    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(prev => {
            if (!prev) return null;
            return updater(prev);
        })
    }, []);

    // *** LEY DE LA MAESTRÍA INTUITIVA (CENTRALIZADA) ***
    useEffect(() => {
        if (!personaje) return;

        if (personaje.clase === 'Novato') {
            const nivelJobActual = Math.min(personaje.job.nivelJob, 5);
            const needsUpdate = personaje.habilidadesAprendidas.some(h => {
                const skillDef = ALL_SKILLS_MAP[h.habilidadId];
                return skillDef && skillDef.clase === 'Novato' && h.nivelMaestria !== nivelJobActual;
            });

            if (needsUpdate) {
                updatePersonajeState(p => {
                    if (!p) return null;
                    const p_copy = JSON.parse(JSON.stringify(p));
                    p_copy.habilidadesAprendidas.forEach((h: HabilidadAprendida) => {
                        const skillDef = ALL_SKILLS_MAP[h.habilidadId];
                        if (skillDef && skillDef.clase === 'Novato') {
                            h.nivelMaestria = nivelJobActual;
                        }
                    });
                    return p_copy;
                });
            }
        }
    }, [personaje?.job.nivelJob, personaje?.clase, personaje?.habilidadesAprendidas, updatePersonajeState]);

    const handleLevelChange = useCallback((type: 'nivel' | 'jobLevel', delta: number) => {
        updatePersonajeState(p => {
            if (!p) return null;
            let p_copy = { ...p };
            if (type === 'nivel') {
                p_copy.nivel = Math.max(1, p.nivel + delta);
            } else if (type === 'jobLevel') {
                p_copy.job.nivelJob = Math.max(1, p.job.nivelJob + delta);
            }

            // Para recalcular puntos disponibles y de job, una lógica más compleja sería necesaria aquí.
            // Por ahora, solo ajustamos el nivel para la simulación visual.

            return p_copy;
        });
    }, [updatePersonajeState]);

    const handleClassChange = useCallback((codex: EquipmentItem) => {
        updatePersonajeState(p => {
            if (!p) return null;
            const soulToPossess = SOULS[codex.id];
            if (!soulToPossess) return p;
            
            const wasNovice = p.clase === 'Novato';
            
            const buildsGuardadas = p.buildsGuardadas;
            const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
            let possessedMannequin = { ...mannequin, ...soulToPossess, inventario: p.inventario, buildsGuardadas };
            
            possessedMannequin.equipo.codex = codex;

            if (wasNovice && soulToPossess.clase !== 'Novato') {
                // Ley del Alma Única: Ritual de Renacimiento
                const pointsToRefund = Object.keys(p.atributos).reduce((acc, key) => {
                    const attrKey = key as keyof typeof p.atributos;
                    return acc + (p.atributos[attrKey] - (NovatoSoul.baseAttributes[attrKey] || 0));
                }, 0);

                possessedMannequin.puntosDisponibles = (p.nivel - 1) + pointsToRefund;
                possessedMannequin.atributos = soulToPossess.atributos!;
                possessedMannequin.habilidadesPasivasEquipadas = []; // Purga de pasivas
                notify({ title: '¡Renacimiento!', description: 'Has dejado atrás la senda del Novato. Tus bonos han sido purgados y tus puntos devueltos.' });
            } else {
                 notify({ title: "Alma Cambiada", description: `El Maniquí ahora está poseído por: ${soulToPossess.clase}` });
            }
            
            return possessedMannequin as Personaje;
        });
    }, [notify, updatePersonajeState]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos'], amount: number) => {
        updatePersonajeState(p => {
            if (!p) return null;
            if (p.puntosDisponibles < amount) {
                notify({ variant: 'destructive', title: 'Puntos Insuficientes' });
                return p;
            }
            const newState = { ...p, puntosDisponibles: p.puntosDisponibles - amount, atributos: { ...p.atributos, [attr]: p.atributos[attr] + amount } };
            return newState;
        });
    }, [updatePersonajeState, notify]);

    const handleResetAttributes = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const soul = SOULS[p.equipo.codex?.id || 'codex-novice-test'] || NovatoSoul;
            const baseAttributes = soul.atributos || soul.baseAttributes;
            if (!baseAttributes) return p;

            const currentPoints = Object.values(p.atributos).reduce((sum, val) => sum + val, 0) - Object.values(baseAttributes).reduce((sum, val) => sum + val, 0);
            
            const newState = { ...p, atributos: baseAttributes, puntosDisponibles: p.puntosDisponibles + currentPoints };
            notify({ title: 'Atributos Reseteados', description: 'Todos los puntos han sido devueltos.' });
            return newState;
        });
    }, [notify, updatePersonajeState]);
    
    const handleSaveBuild = useCallback(() => {
         updatePersonajeState(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = { nombre: `${p.clase} - Build`, puntos: p.atributos };
            notify({ title: "Build Guardada (Sim)", description: `Tu distribución para ${p.clase} ha sido memorizada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    }, [notify, updatePersonajeState]);

    const handleLoadBuild = useCallback(() => {
       updatePersonajeState(p => {
            if (!p || !p.buildsGuardadas) return p;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            const newState = { ...p, atributos: savedBuild.puntos };
            notify({ title: "Build Cargada (Sim)", description: `Tus atributos han sido reasignados.` });
            return newState;
        });
    }, [notify, updatePersonajeState]);

    return {
        personaje: personajeConStats,
        isLoading,
        breakdown,
        totalBonuses: totalBonuses,
        totalAttributes,
        handleLevelChange,
        handleClassChange,
        handleAttributeIncrease,
        handleResetAttributes,
        handleSaveBuild,
        handleLoadBuild,
        updatePersonajeState,
    };
}
