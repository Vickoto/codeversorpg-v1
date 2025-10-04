/**
 * @fileOverview La Academia de Habilidades (v308.0 - El Portal Aislado).
 * Este componente ahora actúa como un portal, cargando dinámicamente
 * el contenido desde un papiro separado para romper una dependencia circular.
 */
'use client';

import React from 'react';
import type { Personaje } from '@/lib/types';
import dynamic from 'next/dynamic';
import { Skeleton } from './ui/skeleton';

// Carga dinámica del contenido para romper el ciclo de importación.
const SkillAcademyContent = dynamic(
    () => import('./skill-academy-content').then(mod => mod.SkillAcademyContent),
    { 
        ssr: false,
        loading: () => <SkillAcademySkeleton />
    }
);

const SkillAcademySkeleton = () => (
    <div className="p-4 space-y-4">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <div className="space-y-6 pt-4">
            <Skeleton className="h-10 w-full" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
    </div>
);


export function SkillAcademy({
    personaje,
    onLearnSkill,
    onUpgradeSkill,
    onDowngradeSkill,
    onForgetSkill,
    totalAttributes,
}: {
    personaje: Personaje;
    onLearnSkill: (skill: any) => void;
    onUpgradeSkill: (skillId: string) => void;
    onDowngradeSkill: (skillId: string) => void;
    onForgetSkill: (skillId: string) => void;
    totalAttributes: any;
}) {
    return (
        <SkillAcademyContent
            personaje={personaje}
            onLearnSkill={onLearnSkill}
            onUpgradeSkill={onUpgradeSkill}
            onDowngradeSkill={onDowngradeSkill}
            onForgetSkill={onForgetSkill}
            totalAttributes={totalAttributes}
        />
    );
}
