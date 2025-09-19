
'use client';

import { TrainingDashboard } from '@/components/training-dashboard';

export default function InventoryTestPage() {
    return (
        <div className="w-full h-full">
            <TrainingDashboard view="inventory" activeZone={null}/>
        </div>
    );
}
