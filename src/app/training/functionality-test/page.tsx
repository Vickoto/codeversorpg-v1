
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TestTube2 } from "lucide-react";
import Link from "next/link";

export default function FunctionalityTestPage() {
    return (
        <div className="w-full h-full flex items-center justify-center">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10 max-w-lg text-center">
                <CardHeader>
                    <div className="flex justify-center mb-4">
                        <TestTube2 className="size-16 text-primary" />
                    </div>
                    <CardTitle className="text-3xl text-glow-primary">
                        Universo de Pruebas de Funcionalidad
                    </CardTitle>
                    <CardDescription className="text-base">
                        Este es un lienzo en blanco, Arquitecto. Un espacio seguro y aislado para reconstruir nuestras lógicas de combate y simulación con las lecciones aprendidas.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Cuando estés listo, procederemos a re-forjar aquí el sistema de batalla, paso a paso.
                    </p>
                </CardContent>
                <CardContent>
                     <Link href="/hub" passHref>
                        <Button variant="outline">Volver al Hub de Aventura</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
