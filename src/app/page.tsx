'use client';

import { AuthGate } from '@/components/auth-gate';
import { RpgDashboard } from '@/components/rpg-dashboard';
import { LoginPage } from '@/components/login-page';

export default function Home() {
  return (
    <main>
      <AuthGate loginComponent={<LoginPage />}>
        <RpgDashboard />
      </AuthGate>
    </main>
  );
}
