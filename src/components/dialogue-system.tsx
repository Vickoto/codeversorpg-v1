
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { ArrowLeft, Swords, Bot } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

// Usaremos un PNJ genérico para la prueba de concepto del nuevo diseño.
const npc = {
    name: 'Artífice (Modo Diseño)',
    avatarUrl: 'https://picsum.photos/seed/artificer/400/400',
    imageHint: 'glowing magic robot',
};

// Conversación genérica para la prueba de diseño.
const conversation = {
    start: {
        text: 'Arquitecto, este es el nuevo diseño del sistema de diálogos. ¿Qué te parece? Podemos iterar sobre este estilo hasta que sea perfecto.',
        options: [
            { text: 'Me gusta esta dirección.', next: 'accept' },
            { text: 'Tengo algunas ideas.', next: 'ask' },
        ],
    },
    accept: {
        text: 'Excelente. Usaremos esta plantilla como base para todos los diálogos del mundo real. Nuestra narrativa tendrá una identidad visual coherente.',
        options: [],
        isEnd: true,
    },
    ask: {
        text: 'Perfecto. Describe los cambios que deseas ver. ¿Ajustamos colores, la disposición, el tamaño de la fuente? La Forja está lista para obedecer.',
        options: [
            { text: 'Volvamos a empezar por ahora.', next: 'start' },
        ],
    },
};

type ConversationNodeKey = keyof typeof conversation;

export function DialogueSystem() {
    const [history, setHistory] = useState<ConversationNodeKey[]>(['start']);
    const { toast } = useToast();

    const currentNodeKey = history[history.length - 1];
    const node = conversation[currentNodeKey];

    const handleOptionClick = (nextNode: ConversationNodeKey) => {
        setHistory(prev => [...prev, nextNode]);
        toast({
            title: 'Decisión Tomada',
            description: `Has elegido un camino. La historia reaccionará.`,
        });
    };

    const handleGoBack = () => {
        if (history.length > 1) {
            setHistory(prev => prev.slice(0, -1));
        }
    }

    return (
        <div className="w-full max-w-4xl">
             <Alert className="mb-4 border-accent/50 bg-accent/10">
                <Bot className="h-4 w-4" />
                <AlertTitle>Forja de Diálogos</AlertTitle>
                <AlertDescription>
                    Este es un entorno de prueba para refinar el aspecto visual del sistema de diálogos. No contiene lógica de juego real.
                </AlertDescription>
            </Alert>
            <Card className="bg-black/30 border-white/10 overflow-hidden relative">
                 <Image 
                    src="https://picsum.photos/seed/dialoguebg/1024/600"
                    alt="Tavern background"
                    fill
                    className="object-cover opacity-30"
                    data-ai-hint="fantasy tavern"
                />
                <div className="relative z-10 flex flex-col h-full">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <Image src={npc.avatarUrl} alt={npc.name} width={80} height={80} className="rounded-full border-2 border-primary" data-ai-hint={npc.imageHint} />
                        <div>
                            <CardTitle className="text-2xl text-glow-primary">{npc.name}</CardTitle>
                            <CardDescription>Constructor de Mundos</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-black/50 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                            <p className="text-lg min-h-[100px]">{node.text}</p>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col items-stretch gap-2 mt-auto">
                        {node.options.map((option, index) => (
                            <Button key={index} variant="outline" onClick={() => handleOptionClick(option.next as ConversationNodeKey)}>
                                {option.text}
                            </Button>
                        ))}
                        {(node as any).isEnd && (
                             <Link href="/" passHref>
                                <Button className="w-full">
                                    <ArrowLeft className="mr-2" />
                                    Volver al Hub
                                </Button>
                            </Link>
                        )}
                    </CardFooter>
                </div>
            </Card>
        </div>
    );
}
