/**
 * @fileOverview Este es el Santuario del Bardo.
 * Un hook dedicado para gestionar todas las notificaciones (toasts)
 * y prevenir los ecos duplicados.
 */

'use client';

import { useToast } from '@/hooks/use-toast';
import { useRef, useCallback } from 'react';

type NotificationPayload = {
    title: string;
    description?: string;
    variant?: 'default' | 'destructive';
};

const COOLDOWN_TIME = 100; // ms

export function useNotification() {
    const { toast } = useToast();
    const lastNotificationTime = useRef<number>(0);

    const notify = useCallback((payload: NotificationPayload) => {
        const now = Date.now();
        
        // Si ha pasado menos tiempo que el cooldown desde la última notificación, ignora esta.
        if (now - lastNotificationTime.current < COOLDOWN_TIME) {
            return;
        }

        lastNotificationTime.current = now;
        toast(payload);
    }, [toast]);

    return { notify };
}
