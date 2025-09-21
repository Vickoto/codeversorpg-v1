/**
 * @fileOverview Orquestador de Simulación 5.0: El Crisol Unificado.
 * Esta versión restaura la visión original del Arquitecto: una única pantalla
 * donde el Banco de Clases y la Arena de Combate conviven. Se elimina la 
 * navegación por vistas y se presenta una interfaz de mando unificada.
 * Se restaura el principio del "Maniquí" y las "Almas".
 */
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Enemy, AttributeBuildPreset } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2, Swords, UserCheck, ArrowLeft, BrainCircuit } from 'lucide-react';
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
        // Asumiendo que recalculateStats es seguro de llamar y devuelve una estructura esperada
        return recalculateStats(personaje).bonuses || {};
    }, [personaje]);

    useEffect(() => {
        if (user) {
            try {
                const savedState = sessionStorage.getItem('trainingPersonaje');
                if (savedState) {
                    setPersonaje(JSON.parse(savedState));
                } else {
                     // Principio del Maniquí: Empezar con el recipiente y el alma de novato
                     const soulToPossess = NOVICE_SOUL;
                     const newCharacterBase: Personaje = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess } as Personaje;
                     const { stats } = recalculateStats(newCharacterBase);
                     newCharacterBase.statsDerivadas = stats;
                     setPersonaje(newCharacterBase);
                     sessionStorage.setItem('trainingPersonaje', JSON.stringify(newCharacterBase));
                }
            } catch (error) {
                console.error("Error al cargar o inicializar el estado del personaje:", error);
                 // Fallback seguro al principio del Maniquí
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
            if (!soulToPossess) {
                notify({ variant: 'destructive', title: 'Error de Alma', description: 'No se encontró la esencia para este Códex.' });
                return p;
            }

            // Preservar la memoria (builds guardadas)
            const savedBuilds = p.buildsGuardadas;

            // Crear el nuevo ser desde el Maniquí + Alma
            const newCharacterBase: Personaje = { 
                ...MANNEQUIN_BLUEPRINT, 
                ...soulToPossess, 
                buildsGuardadas: savedBuilds 
            } as Personaje;
            
            notify({ title: `Alma Cambiada: ${newCharacterBase.clase}`, description: 'El Maniquí ha sido poseído por una nueva esencia.' });
            return newCharacterBase;
        });
    }, [updateCharacterState, notify]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updateCharacterState(p => {
            if (p.puntosDisponibles <= 0) {
                notify({ variant: 'destructive', title: 'Sin Puntos', description: 'No tienes puntos de atributo para asignar.' });
                return p;
            }
            const newState = { ...p, puntosDisponibles: p.puntosDisponibles - 1, atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 } };
            return newState;
        });
    }, [updateCharacterState, notify]);

    const handleResetAttributes = useCallback(() => {
        updateCharacterState(p => {
            const soul = SOUL_MAP[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL;
            if (!soul.atributos) return p; // Guardia de seguridad
            
            // Recalcular puntos gastados
            let puntosGastados = 0;
            for(const attr in p.atributos){
                const key = attr as keyof Personaje['atributos'];
                puntosGastados += p.atributos[key] - (soul.atributos[key] || 0);
            }

            const newState = { ...p, atributos: soul.atributos as Personaje['atributos'], puntosDisponibles: p.puntosDisponibles + puntosGastados };
            notify({ title: 'Atributos Reseteados', description: `Has recuperado ${puntosGastados} puntos.`});
            return newState;
        });
    }, [updateCharacterState, notify]);

    const handleSaveBuild = useCallback(() => {
        updateCharacterState(p => {
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} - Nivel ${p.nivel}`,
                puntos: p.atributos,
            };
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
            if(!soul.atributos) return p;

            let basePoints = 0;
            for(const attr in soul.atributos){
                 basePoints += soul.atributos[attr as keyof Personaje['atributos']] || 0;
            }

            let buildPoints = 0;
            for(const attr in savedBuild.puntos){
                 buildPoints += savedBuild.puntos[attr as keyof Personaje['atributos']] || 0;
            }
            
            const pointsSpent = buildPoints - basePoints;
            const totalPointsAvailable = p.nivel > 1 ? (p.nivel - 1) : 0;
            const newPuntosDisponibles = totalPointsAvailable - pointsSpent;

            if (newPuntosDisponibles < 0) {
                 notify({ variant: 'destructive', title: "Puntos Insuficientes", description: `No tienes el nivel para cargar esta build.` });
                 return p;
            }

            notify({ title: "Build Cargada", description: `Tus atributos para ${p.clase} han sido restaurados.` });
            return { ...p, atributos: savedBuild.puntos, puntosDisponibles: newPuntosDisponibles };
        });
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
                            <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><BrainCircuit /> Crisol de Pruebas Unificado</CardTitle>
                            <CardDescription>Unifica el Banco de Clases, la Academia de Habilidades y la Arena en un solo lugar.</CardDescription>
                        </div>
                        <Link href="/" passHref><Button variant="outline" className='shrink-0'><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
                     </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* --- Columna Izquierda: Construcción del Héroe --- */}
                    <div className="space-y-6">
                        <PlayerStatusCard personaje={personaje} />
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <CodexSelector personaje={personaje} onClassChange={handleClassChange} />
                            <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                        </div>
                         <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                    </div>

                     {/* --- Columna Derecha: Arena de Combate --- */}
                    <div className="space-y-6">
                        <Card className='bg-secondary/30'>
                            <CardHeader>
                                <CardTitle>Arena de Combate</CardTitle>
                                <CardDescription>Selecciona un adversario y entra en la simulación de batalla.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="font-bold mb-2">Adversario Seleccionado</h4>
                                    {enemy && <PlayerStatusCard personaje={{...enemy, nombre: enemy.name, nivel: 0, job: {nivelJob:0, xpJob:0, xpSiguienteNivelJob: 0, puntosJob: 0}, statsDerivadas: {hpActual: enemy.hp, hpMax: enemy.maxHp, energiaMax:0, energiaActual: 0, manaMax:0, manaActual: 0, ppMax:0, ppActual: 0, ataqueFisicoMin: 0, ataqueFisicoMax: 0, ataqueMagicoMin: 0, ataqueMagicoMax: 0, defensaFisica: 0, defensaMagica: 0, evasion: 0, precision: 0, probCritico: 0, dañoCritico: 0, velocidadAtaque: 0, pasos: 0, resistenciaVeneno: 0, resistenciaParalisis: 0, resistenciaPetrificacion: 0, resistenciaSangrado: 0, resistenciaQuemadura: 0, resistenciaSilencio: 0, resistenciaCeguera: 0, resistenciaConfusion: 0, resistenciaSueño: 0, resistenciaMaldicion: 0 }, xpSiguienteNivel: 0, apodo:'', clase: enemy.enemyType, raza:'', xp:0 } as any} />}
                                </div>
                                 <div className="space-y-2">
                                     <h4 className="font-bold">Cambiar Adversario</h4>
                                     {ENEMY_SOULS.map(e => (
                                         <Button key={e.id} variant={enemy?.id === e.id ? 'default' : 'outline'} className="w-full" onClick={() => setEnemy(e)}>
                                             {e.name}
                                         </Button>
                                     ))}
                                 </div>
                                 <Button className="w-full" size="lg">
                                    <Swords className="mr-2"/>
                                    ¡Entrar en la Arena!
                                 </Button>
                            </CardContent>
                        </Card>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
