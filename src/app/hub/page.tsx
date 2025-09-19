
'use client';

import { RpgDashboard } from '@/components/rpg-dashboard';

export default function HubPage() {
  // Esta página ahora renderiza el RpgDashboard en modo hub.
  // El contenido real del hub se gestiona en GameHub, que es llamado por RpgDashboard.
  return <RpgDashboard view="hub" />;
}
