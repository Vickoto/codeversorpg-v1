
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster"
import { AuthProvider } from '@/components/auth-provider';
import DiagnosticPanel from "@/components/Diagnostic/DiagnosticPanel";
import NoviceHUD from "@/components/HUD/NoviceHUD";

export const metadata: Metadata = {
  title: 'Codeverso RPG',
  description: 'A futuristic RPG battle simulator.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const testStats = { hp: 120, mana: 80, level: 5, exp: 340 };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased", "bg-background")}>
        <AuthProvider>
          {children}
          <NoviceHUD stats={testStats} />
          <DiagnosticPanel />
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
