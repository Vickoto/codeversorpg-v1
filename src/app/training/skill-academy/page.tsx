
'use client';

import { TrainingDashboard } from '@/components/training-dashboard';

export default function SkillAcademyPage() {
    return (
        <div className="w-full h-full">
            <TrainingDashboard view="skill-academy" activeZone={null}/>
        </div>
    );
}
