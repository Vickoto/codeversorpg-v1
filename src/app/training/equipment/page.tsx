
'use client';

import { TrainingDashboard } from '@/components/training-dashboard';

export default function EquipmentTestPage() {
    return (
        <div className="w-full h-full">
            <TrainingDashboard view="equipment" activeZone={null}/>
        </div>
    );
}
