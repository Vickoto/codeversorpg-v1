
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { BookHeart, ShoppingCart, HelpCircle, UserCheck, Swords, Star, Bot, TestTube2, MessageSquare, ScrollText } from 'lucide-react';
import { Button } from './ui/button';
import SimEntryProbe from './diagnostics/SimEntryProbe';

export function GameHub({ onOpenGuide }: { onOpenGuide: () => void }) {
    // La lógica de los portales se comenta temporalmente para ejecutar el diagnóstico.
    // El componente SimEntryProbe ahora toma el control de esta vista.
    return <SimEntryProbe />;
}
