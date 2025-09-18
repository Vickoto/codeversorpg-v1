
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Bot, Package } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function TrainingPage() {
    return (
        <div className="container mx-auto flex justify-center items-center h-full">
            <Card className="w-full max-w-md bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader>
                    <CardTitle className="text-3xl text-glow-primary">Arena de Entrenamiento</CardTitle>
                    <CardDescription>
                        Invoca un maniquí de prueba para obtener un botín predefinido.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <Alert className="border-primary/50 bg-primary/10">
                        <Bot className="h-4 w-4" />
                        <AlertTitle>Modo de Simulación</AlertTitle>
                        <AlertDescription>
                        La página de batalla ahora contiene un Maniquí de Botín predefinido.
                        </AlertDescription>
                    </Alert>

                     <div className='space-y-2'>
                        <p className='text-sm text-center text-muted-foreground'>Invoca un maniquí para obtener un botín de prueba.</p>
                        <Link href="/battle" passHref>
                            <Button className='w-full' variant='default' size='lg'>
                                <Package className='mr-2'/>
                                Invocar Maniquí de Botín
                            </Button>
                        </Link>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
