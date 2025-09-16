
'use client';

import React from 'react';
import { useAuth } from '@/components/auth-provider';
import { Loader2 } from 'lucide-react';

type AuthGateProps = {
  children: React.ReactNode;
  loginComponent: React.ReactNode;
};

export function AuthGate({ children, loginComponent }: AuthGateProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Codeverso...</p>
      </div>
    );
  }

  if (!user) {
    return <>{loginComponent}</>;
  }

  return <>{children}</>;
}
