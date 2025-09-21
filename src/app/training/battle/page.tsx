
'use client';

import { BattleSimulation } from '@/components/battle-simulation';
import { TrainingDashboard } from '@/components/training-dashboard';


export default function BattleSimulationPage() {
    return (
        <div className="w-full h-full flex items-center justify-center">
            <TrainingDashboard view="battle-simulation" />
        </div>
    );
}
