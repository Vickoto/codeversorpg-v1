
'use client';

import { BattleSimulation } from '@/components/battle-simulation';
import { TrainingDashboard } from '@/components/training-dashboard';

export default function BattleSimulationPage() {
    return (
        <div className="w-full h-full flex items-center justify-center">
            {/* El TrainingDashboard gestionará la lógica del personaje en segundo plano */}
            <TrainingDashboard view='battle-simulation' />
        </div>
    );
}
