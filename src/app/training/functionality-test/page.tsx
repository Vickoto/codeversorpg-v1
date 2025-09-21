
'use client';

import { BattleScene } from "@/components/battle-simulation/battle-scene";
import { MANNEQUIN_BLUEPRINT } from "@/lib/data/test/personajes/mannequin";
import { MONSTER_MANNEQUIN } from "@/lib/data/test/monsters/test/monster_mannequin";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function FunctionalityTestPage() {
    // Para este primer paso, usamos los planos directamente.
    // En el futuro, esto será manejado por el estado del TrainingDashboard.
    const player = MANNEQUIN_BLUEPRINT;
    const enemy = MONSTER_MANNEQUIN;

    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4">
            <div className="w-full max-w-7xl">
                 <Link href="/hub" passHref>
                    <Button variant="outline">
                        <ArrowLeft className="mr-2"/>
                        Volver al Hub de Aventura
                    </Button>
                </Link>
            </div>
            <BattleScene 
                player={player} 
                enemy={enemy} 
                damageEvents={[]} 
            />
        </div>
    );
}
