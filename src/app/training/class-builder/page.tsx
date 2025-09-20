
'use client';

import { TrainingDashboard } from '@/components/training-dashboard';

export default function ClassBuilderPage() {
    return (
        <div className="w-full h-full">
            <TrainingDashboard view="class-builder" activeZone={null}/>
        </div>
    );
}
