
'use client';

import { RpgDashboard } from '@/components/rpg-dashboard';

export default function DialoguePage() {
    // Esta página ahora renderiza el RpgDashboard en modo diálogo,
    // convirtiéndola en el punto de entrada oficial para la aventura.
    return <RpgDashboard view="dialogue" />;
}
