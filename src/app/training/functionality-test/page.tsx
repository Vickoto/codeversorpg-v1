/**
 * @fileOverview Esta página ahora sirve como el punto de entrada
 * para el Orquestador de Simulación reconstruido.
 */
'use client';

import { TrainingDashboard } from "@/components/training-dashboard";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

function LoadingFallback() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p className="mt-4 text-lg">Cargando Orquestador de Simulación...</p>
        </div>
    )
}

export default function FunctionalityTestPage() {
    return (
        // Envolvemos el dashboard en Suspense para manejar la carga de estado del cliente
        <Suspense fallback={<LoadingFallback />}>
            <TrainingDashboard initialView="arena" />
        </Suspense>
    );
}
