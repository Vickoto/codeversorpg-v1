
/**
 * @fileOverview Este es el Santuario del Bardo.
 * Un hook dedicado para gestionar todas las notificaciones (toasts)
 * y prevenir los ecos duplicados. Ahora con la lógica de "crear o actualizar".
 */

'use client';

import { toast, activeToasts } from '@/hooks/use-toast';
import { useRef, useCallback } from 'react';

type NotificationPayload = {
    title: string;
    description?: string;
    variant?: 'default' | 'destructive';
    key?: string; // Clave única para la notificación actualizable
};

export function useNotification() {
    const { toast: showToast } = toast();

    const notify = useCallback((payload: NotificationPayload) => {
        const { key, ...toastProps } = payload;
        
        if (key && activeToasts.has(key)) {
            // Si hay un toast activo con esta clave, lo actualizamos.
            const toastId = activeToasts.get(key)!;
            showToast({ id: toastId, ...toastProps });
        } else {
            // Si no, creamos uno nuevo.
            const newToast = showToast(toastProps);
            if (key) {
                activeToasts.set(key, newToast.id);
            }
        }
    }, [showToast]);

    return { notify };
}
