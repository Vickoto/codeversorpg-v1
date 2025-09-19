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

const DEBOUNCE_TIME = 100; // ms

export function useNotification() {
    const { toast } = useToast();
    const lastNotification = useRef<{
        payload: NotificationPayload;
        time: number;
    } | null>(null);

    const notify = useCallback((payload: NotificationPayload) => {
        const now = Date.now();
        const last = lastNotification.current;

        // Si la última notificación es idéntica y ocurrió hace menos de DEBOUNCE_TIME ms,
        // la consideramos un eco y la ignoramos.
        if (last && now - last.time < DEBOUNCE_TIME && JSON.stringify(last.payload) === JSON.stringify(payload)) {
            return;
        }

        lastNotification.current = { payload, time: now };
        toast(payload);
    }, [toast]);

    return { notify };
}
