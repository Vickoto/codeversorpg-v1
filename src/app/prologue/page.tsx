
'use client';

import { ChapterHub } from '@/components/chapter-hub';
import { 
    ZONE_DEBUGGING_FIELDS, 
    ZONE_TWISTED_FOREST, 
    ZONE_CRYSTAL_CAVES, 
    ZONE_SUMMIT_OF_ERRORS,
    ZONE_FINAL_BOSS_LAIR
} from '@/lib/data/zones/prologue';

const prologueZones = [
    ZONE_DEBUGGING_FIELDS,
    ZONE_TWISTED_FOREST,
    ZONE_CRYSTAL_CAVES,
    ZONE_SUMMIT_OF_ERRORS,
    ZONE_FINAL_BOSS_LAIR,
];

// Placeholder for a special crafting zone
const craftingZone = {
    id: 'zone-prologue-forge',
    nombre: 'Forja del Prólogo',
    descripcion: 'Un lugar para forjar artefactos con los botines de tus victorias.',
    isSpecial: true,
    link: '/training/crafting',
};


export default function ProloguePage() {
    return (
        <ChapterHub
            title="Prólogo: El Eco en los Campos de Depuración"
            description="Tu viaje comienza aquí. Supera las zonas corruptas para forjar la llave que abrirá el camino al mundo real."
            zones={prologueZones}
            specialZones={[craftingZone]}
            isTrainingMode={true}
        />
    );
}

