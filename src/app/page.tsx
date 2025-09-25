
'use client';

import { useAuth } from '@/components/auth-provider';
import { RpgDashboard } from '@/components/rpg-dashboard';
import { LoginPage } from '@/components/login-page';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Codeverso...</p>
      </div>
    );
  }

  return (
    <main className="flex-grow flex flex-col items-center justify-center p-4">
       {user ? <RpgDashboard view="hub" /> : <LoginPage />}
    </main>
  );
}
