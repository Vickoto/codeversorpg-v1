/**
 * @fileOverview Orquestador de Simulación 6.0: El Crisol de Habilidades.
 * El dashboard ahora integra la Academia de Habilidades, permitiendo
 * la gestión completa de atributos y skills en una única pantalla.
 */
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, AttributeBuildPreset } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2, Swords, UserCheck, ArrowLeft } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { Button } from './ui/button';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';
import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { PlayerStatusCard } from './player-status-card';
import { AttributeManager, CodexSelector, SavedBuildsViewer } from './class-builder';
import Link from 'next/link';
import { SkillAcademy } from './skill-academy';

const SOUL_MAP: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL,
    'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL,
    'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL,
    'codex-assassin-test': ASSASSIN_SOUL,
};

const ENEMY_SOULS = [GOBLIN_DUMMY, INFERNAL_DRAGON_DUMMY];

export function TrainingDashboard() {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [enemy, setEnemy] = useState<Enemy | null>(GOBLIN_DUMMY);

    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {};
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    useEffect(() => {
        if (user) {
            try {
                const savedState = sessionStorage.getItem('trainingPersonaje');
                if (savedState) {
                    setPersonaje(JSON.parse(savedState));
                } else {
                     const soulToPossess = NOVICE_SOUL;
                     const newCharacterBase: Personaje = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess } as Personaje;
                     const { stats } = recalculateStats(newCharacterBase);
                     newCharacterBase.statsDerivadas = stats;
                     setPersonaje(newCharacterBase);
                     sessionStorage.setItem('trainingPersonaje', JSON.stringify(newCharacterBase));
                }
            } catch (error) {
                console.error("Error al cargar o inicializar el estado del personaje:", error);
                 const soulToPossess = NOVICE_SOUL;
                 const newCharacterBase: Personaje = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess } as Personaje;
                 const { stats } = recalculateStats(newCharacterBase);
                 newCharacterBase.statsDerivadas = stats;
                 setPersonaje(newCharacterBase);
                 sessionStorage.setItem('trainingPersonaje', JSON.stringify(newCharacterBase));
            }
            setIsLoading(false);
        }
    }, [user]);

    const updateCharacterState = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(p => {
            if (!p) return null;
            const newState = updater(p);
            const { stats } = recalculateStats(newState);
            newState.statsDerivadas = stats;
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(newState));
            return newState;
        });
    }, []);

    const handleClassChange = useCallback((codex: EquipmentItem) => {
        updateCharacterState(p => {
            const soulToPossess = SOUL_MAP[codex.id];
            if (!soulToPossess) return p;
            const savedBuilds = p.buildsGuardadas;
            const newCharacterBase: Personaje = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess, buildsGuardadas: savedBuilds } as Personaje;
            notify({ title: `Alma Cambiada: ${newCharacterBase.clase}`, description: 'El Maniquí ha sido poseído por una nueva esencia.' });
            return newCharacterBase;
        });
    }, [updateCharacterState, notify]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updateCharacterState(p => {
            if (p.puntosDisponibles <= 0) return p;
            const newState = { ...p, puntosDisponibles: p.puntosDisponibles - 1, atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 } };
            return newState;
        });
    }, [updateCharacterState]);

    const handleResetAttributes = useCallback(() => {
        updateCharacterState(p => {
            const soul = SOUL_MAP[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL;
            const baseAttributes = soul.atributos;
            const totalPoints = (p.nivel - 1);
            const newState = { ...p, atributos: baseAttributes as Personaje['atributos'], puntosDisponibles: totalPoints };
            notify({ title: 'Atributos Reseteados', description: 'Los puntos han sido devueltos.'});
            return newState;
        });
    }, [updateCharacterState, notify]);

    const handleSaveBuild = useCallback(() => {
        updateCharacterState(p => {
            const currentBuild: AttributeBuildPreset = { nombre: `${p.clase} - Nivel ${p.nivel}`, puntos: p.atributos };
            const newBuilds = { ...p.buildsGuardadas, [p.clase]: currentBuild };
            notify({ title: "Build Guardada", description: `Tu distribución para ${p.clase} ha sido memorizada.` });
            return { ...p, buildsGuardadas: newBuilds };
        });
    }, [updateCharacterState, notify]);

    const handleLoadBuild = useCallback(() => {
        updateCharacterState(p => {
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            const soul = SOUL_MAP[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL;
            const basePoints = Object.values(soul.atributos || {}).reduce((sum, val) => sum + (val || 0), 0);
            const buildPoints = Object.values(savedBuild.puntos).reduce((sum, val) => sum + val, 0);
            const pointsSpent = buildPoints - basePoints;

            notify({ title: "Build Cargada", description: `Tus atributos para ${p.clase} han sido restaurados.` });
            return { ...p, atributos: savedBuild.puntos, puntosDisponibles: (p.nivel - 1) - pointsSpent };
        });
    }, [updateCharacterState, notify]);

    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
        updateCharacterState(p => {
            const newLearned = { habilidadId: skill.id, nivelMaestria: 1 };
            const isPassive = skill.tipo === 'Pasiva';
            const habilidadesAprendidas = [...p.habilidadesAprendidas, newLearned];
            const habilidadesPasivasEquipadas = isPassive ? [...p.habilidadesPasivasEquipadas, newLearned] : p.habilidadesPasivasEquipadas;
            
            notify({ title: 'Habilidad Aprendida', description: `Has aprendido: ${skill.nombre}` });

            return { ...p, habilidadesAprendidas, habilidadesPasivasEquipadas };
        });
    }, [updateCharacterState, notify]);

    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {
        updateCharacterState(p => {
            const skillToForget = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillToForget) return p;

            const puntosRecuperados = skillToForget.nivelMaestria > 1 ? skillToForget.nivelMaestria - 1 : 0;
            
            const habilidadesAprendidas = p.habilidadesAprendidas.filter(s => s.habilidadId !== skillId);
            const habilidadesEquipadas = p.habilidadesEquipadas.map(s => s?.habilidadId === skillId ? null : s) as (HabilidadAprendida | null)[];
            const habilidadesPasivasEquipadas = p.habilidadesPasivasEquipadas.filter(s => s.habilidadId !== skillId);

            notify({ title: 'Habilidad Olvidada', description: `Has recuperado ${puntosRecuperados} PJ.` });
            
            return { 
                ...p, 
                habilidadesAprendidas, 
                habilidadesEquipadas,
                habilidadesPasivasEquipadas,
                job: { ...p.job, puntosJob: p.job.puntosJob + puntosRecuperados }
            };
        });
    }, [updateCharacterState, notify]);

    const handleUpgradeSkill = useCallback((skillId: string, amount: number) => {
        updateCharacterState(p => {
            const skill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skill || p.job.puntosJob < amount) return p;
            
            skill.nivelMaestria = Math.min(10, skill.nivelMaestria + amount);
            
            notify({ title: 'Habilidad Mejorada', description: `Tu habilidad ha subido de nivel.` });

            return { ...p, job: { ...p.job, puntosJob: p.job.puntosJob - amount } };
        });
    }, [updateCharacterState, notify]);
    
    const handleDowngradeSkill = useCallback((skillId: string) => {
        updateCharacterState(p => {
            const skill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skill || skill.nivelMaestria <= 1) return p;
            
            skill.nivelMaestria -= 1;
            notify({ title: 'Habilidad Degradada', description: `Has recuperado 1 PJ.` });
            return { ...p, job: { ...p.job, puntosJob: p.job.puntosJob + 1 } };
        });
    }, [updateCharacterState, notify]);

    const handleEquipSkill = useCallback((skill: HabilidadAprendida, slot: number) => {
        updateCharacterState(p => {
            const habilidadesEquipadas = [...p.habilidadesEquipadas];
            habilidadesEquipadas[slot] = skill;
            return { ...p, habilidadesEquipadas };
        });
        notify({ title: 'Habilidad Equipada', description: 'Lista para el combate.' });
    }, [updateCharacterState, notify]);

    const handleUnequipSkill = useCallback((slotIndex: number) => {
        updateCharacterState(p => {
            const habilidadesEquipadas = [...p.habilidadesEquipadas];
            habilidadesEquipadas[slotIndex] = null;
            return { ...p, habilidadesEquipadas };
        });
        notify({ title: 'Habilidad Desequipada' });
    }, [updateCharacterState, notify]);
    
    if (isLoading || !personaje) {
        return <div className="flex min-h-screen flex-col items-center justify-center"><Loader2 className="h-16 w-16 animate-spin text-primary" /><p className="mt-4 text-lg">Cargando Simulación...</p></div>;
    }

    return (
        <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-8">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                 <CardHeader>
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div>
                            <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><UserCheck /> Crisol de Pruebas</CardTitle>
                            <CardDescription>Unifica el Banco de Clases, la Academia de Habilidades y la Arena en un solo lugar.</CardDescription>
                        </div>
                        <Link href="/" passHref><Button variant="outline" className='shrink-0'><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
                     </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Columna Izquierda: Construcción del Héroe */}
                    <div className="lg:col-span-5 space-y-6">
                        <PlayerStatusCard personaje={personaje} />
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <CodexSelector personaje={personaje} onClassChange={handleClassChange} />
                            <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                        </div>
                         <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                         <div>
                            <h3 className='text-xl font-bold mb-2 flex items-center gap-2'><Swords />Arena</h3>
                            {enemy ? <PlayerStatusCard personaje={{...enemy, nombre: enemy.name, nivel: 0, job: {nivelJob:0, xpJob:0, xpSiguienteNivelJob: 0, puntosJob: 0}, statsDerivadas: {hpActual: enemy.hp, hpMax: enemy.maxHp, energiaMax:0, energiaActual: 0, manaMax:0, manaActual: 0, ppMax:0, ppActual: 0, ataqueFisicoMin: 0, ataqueFisicoMax: 0, ataqueMagicoMin: 0, ataqueMagicoMax: 0, defensaFisica: 0, defensaMagica: 0, evasion: 0, precision: 0, probCritico: 0, dañoCritico: 0, velocidadAtaque: 0, pasos: 0, resistenciaVeneno: 0, resistenciaParalisis: 0, resistenciaPetrificacion: 0, resistenciaSangrado: 0, resistenciaQuemadura: 0, resistenciaSilencio: 0, resistenciaCeguera: 0, resistenciaConfusion: 0, resistenciaSueño: 0, resistenciaMaldicion: 0 }, xpSiguienteNivel: 0, apodo:'', clase: enemy.enemyType, raza:'', xp:0 } as any} /> : <p>Ninguno</p>}
                        </div>
                    </div>

                    {/* Columna Derecha: Academia de Habilidades */}
                    <div className="lg:col-span-7">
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
                            onViewChange={() => {}} // Placeholder
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
