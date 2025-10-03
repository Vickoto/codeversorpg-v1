/**
 * @fileOverview Unifica y exporta todos los Grimorios de Relevancia.
 */

import { NOVICE_RELEVANT_STATS } from './novice';
import { WARRIOR_RELEVANT_STATS } from './warrior';
import { MAGE_RELEVANT_STATS } from './mage';
import { PRIEST_RELEVANT_STATS } from './priest';
import { RANGER_RELEVANT_STATS } from './ranger';
import { ASSASSIN_RELEVANT_STATS } from './assassin';
import { Shield, Flame, TestTube2, Droplets, ShieldAlert, Bone, Waves, Zap, Leaf, BrainCircuit, Heart, Sparkles as SparklesIcon, Hammer, Star } from 'lucide-react';
import React from 'react';


export const CLASS_RELEVANT_STATS: Record<string, any> = {
    'Novato': NOVICE_RELEVANT_STATS,
    'Guerrero': WARRIOR_RELEVANT_STATS,
    'Mago': MAGE_RELEVANT_STATS,
    'Sacerdote': PRIEST_RELEVANT_STATS,
    'Guardabosques': RANGER_RELEVANT_STATS,
    'Asesino': ASSASSIN_RELEVANT_STATS,
};

export const statDescriptions: Record<string, { title: string, description: string, icon?: React.ReactNode }> = {
    dañoQuemaduraPorTurno: { title: 'Quemadura', description: 'Daño de Fuego infligido por turno.', icon: <Flame className="size-4 text-orange-400" /> },
    dañoVenenoPorTurno: { title: 'Veneno', description: 'Daño de Naturaleza infligido por turno.', icon: <TestTube2 className="size-4 text-green-400" /> },
    dañoSangradoPorTurno: { title: 'Sangrado', description: 'Daño Físico que ignora parte de la armadura, infligido por turno.', icon: <Droplets className="size-4 text-red-500" /> },
    dañoCorrupcionArcanaPorTurno: { title: 'Corrupción Arcana', description: 'Daño Mágico que aumenta el coste de maná del objetivo, por turno.', icon: <ShieldAlert className="size-4 text-purple-400" /> },
    dañoMaldicionNecroticaPorTurno: { title: 'Maldición Necrótica', description: 'Daño de Oscuridad que reduce la curación recibida, por turno.', icon: <Bone className="size-4 text-gray-400" /> },
    dañoCongelacionProfundaPorTurno: { title: 'Congelación', description: 'Daño de Hielo que reduce la agilidad del objetivo, por turno.', icon: <Waves className="size-4 text-blue-300" /> },
    dañoElectrocuciónPorTurno: { title: 'Electrocución', description: 'Daño de Rayo por turno, puede saltar a otros enemigos.', icon: <Zap className="size-4 text-yellow-300" /> },
    dañoDescomposicionAcidaPorTurno: { title: 'Ácido', description: 'Daño que reduce la defensa física del objetivo, por turno.', icon: <TestTube2 className="size-4 text-lime-500" /> },
    dañoPlagaDeLangostasPorTurno: { title: 'Plaga', description: 'Daño de Oscuridad a todos los enemigos, por turno.', icon: <Leaf className="size-4 text-amber-800" /> },
    drenadoTormentoPsiquicoPorTurno: { title: 'Drenaje Psíquico', description: 'Drena Maná o Energía del objetivo, por turno.', icon: <BrainCircuit className="size-4 text-pink-400" /> },
    dañoFamiliarArcanoPorTurno: { title: 'Mordisco Arcano', tooltip: 'Daño arcano infligido por tu familiar.', icon: <Zap className="size-4 text-fuchsia-400" /> },
    curacionRegeneracionVitalPorTurno: { title: 'Regeneración Vital', description: 'Cura HP por turno.', icon: <Heart className="size-4 text-green-500" /> },
    restauracionManaPorTurno: { title: 'Rest. Maná', description: 'Restaura Maná por turno.', icon: <SparklesIcon className="size-4 text-blue-500" /> },
    restauracionEnergiaPorTurno: { title: 'Rest. Energía', description: 'Restaura Energía por turno.', icon: <Hammer className="size-4 text-yellow-500" /> },
    escudoDeLuzPorTurno: { title: 'Escudo de Luz', description: 'Otorga un escudo que absorbe daño y se regenera por turno.', icon: <Shield className="size-4 text-yellow-200" /> },
    resistenciaVeneno: { title: 'Res. Veneno', description: 'Reduce la probabilidad y el daño del veneno.', icon: <Shield className="size-4" /> },
    resistenciaSangrado: { title: 'Res. Sangrado', description: 'Reduce el daño por sangrado.', icon: <Shield className="size-4" /> },
    resistenciaQuemadura: { title: 'Res. Quemadura', description: 'Reduce el daño de quemaduras.', icon: <Shield className="size-4" /> },
    resistenciaMaldicion: { title: 'Res. Maldición', description: 'Reduce el efecto de las maldiciones.', icon: <Shield className="size-4" /> },
    resistenciaSilencio: { title: 'Res. Silencio', description: 'Reduce la probabilidad de ser silenciado.', icon: <Shield className="size-4" /> },
    resistenciaCeguera: { title: 'Res. Ceguera', description: 'Reduce la probabilidad de ser cegado.', icon: <Shield className="size-4" /> },
    resistenciaParalisis: { title: 'Res. Parálisis', description: 'Reduce la probabilidad de ser paralizado.', icon: <Shield className="size-4" /> },
    resistenciaAturdimiento: { title: 'Res. Aturdimiento', description: 'Reduce la probabilidad de ser aturdido.', icon: <Shield className="size-4" /> },
    resistenciaPetrificacion: { title: 'Res. Petrificación', description: 'Reduce la probabilidad de ser petrificado.', icon: <Shield className="size-4" /> },
    resistenciaSueño: { title: 'Res. Sueño', description: 'Reduce la probabilidad de ser dormido.', icon: <Shield className="size-4" /> },
    resistenciaConfusion: { title: 'Res. Confusión', description: 'Reduce la probabilidad de ser confundido.', icon: <Shield className="size-4" /> },
};