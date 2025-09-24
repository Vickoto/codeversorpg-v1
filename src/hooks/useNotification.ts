/**
 * @fileOverview El Santuario del Bardo (v2.0 - Restaurado).
 * Este hook implementa la lógica de "debounce" para prevenir notificaciones duplicadas (ecos)
 * que ocurren debido a re-renderizados rápidos en React.
 */

'use client';

import { useToast } from '@/hooks/use-toast';
import { useCallback, useRef } from 'react';

type NotificationPayload = {
    title: string;
    description?: string;
    variant?: 'default' | 'destructive';
};

export function useNotification() {
    const { toast } = useToast();
    const lastNotification = useRef<{ message: string; time: number } | null>(null);

    const notify = useCallback((payload: NotificationPayload) => {
        const now = Date.now();
        const notificationMessage = `${payload.title}:${payload.description}`;

        // Lógica de Debounce (Anti-Eco)
        if (
            lastNotification.current &&
            lastNotification.current.message === notificationMessage &&
            now - lastNotification.current.time < 100 // Ignorar si es idéntico y en menos de 100ms
        ) {
            return; // Es un eco, se aniquila.
        }

        // Actualizar la memoria del Bardo
        lastNotification.current = {
            message: notificationMessage,
            time: now,
        };

        // Cantar la hazaña
        toast(payload);
        
    }, [toast]);

    return { notify };
}
