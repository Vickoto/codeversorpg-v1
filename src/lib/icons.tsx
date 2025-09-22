/**
 * @fileOverview Glosario de Iconos.
 * Mapea cada atributo a su icono correspondiente para unificar el lenguaje visual.
 */

import { Hammer, Wind, Crosshair, BrainCircuit, Heart, Shield, Sparkles, ZapCircle, Zap } from 'lucide-react';
import type { Personaje } from './types';

export const attributeIcons: Record<keyof Personaje['atributos'], React.ReactNode> = {
    fuerza: <Hammer className="inline-block size-4" />,
    agilidad: <Wind className="inline-block size-4" />,
    destreza: <Crosshair className="inline-block size-4" />,
    inteligencia: <BrainCircuit className="inline-block size-4" />,
    vitalidad: <Heart className="inline-block size-4" />,
    constitucion: <Shield className="inline-block size-4" />,
    suerte: <Sparkles className="inline-block size-4" />,
};

export { ZapCircle, Zap };
