
/**
 * @fileOverview Este es el Santuario del Bardo.
 * Un hook dedicado para gestionar todas las notificaciones (toasts).
 * Se ha revertido a una implementación simple para evitar ecos.
 */

'use client';

import { useToast } from '@/hooks/use-toast';
import { useCallback } from 'react';

type NotificationPayload = {
    title: string;
    description?: string;
    variant?: 'default' | 'destructive';
};

export function useNotification() {
    const { toast } = useToast();

    const notify = useCallback((payload: NotificationPayload) => {
        toast(payload);
    }, [toast]);

    return { notify };
}
