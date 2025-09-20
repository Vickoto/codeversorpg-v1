
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { ArrowLeft, Swords, Bot } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { ScrollArea } from './ui/scroll-area';

const npc = {
    name: 'Artífice (Modo Diseño)',
    avatarUrl: 'https://picsum.photos/seed/artificer/400/400',
    imageHint: 'glowing magic robot',
};

const conversation = {
    start: {
        text: 'Arquitecto, este es el nuevo diseño de diálogo cinematográfico. El avatar es más grande y el texto flota sobre la escena. ¿Seguimos esta dirección?',
        options: [
            { text: 'Perfecto. Es exactamente lo que quería.', next: 'accept' },
            { text: 'Necesito más ajustes.', next: 'ask' },
            { text: 'El texto es muy largo, probemos el scroll.', next: 'long_text' },
        ],
    },
    long_text: {
        text: 'Esta es una prueba de un texto deliberadamente largo para verificar que la funcionalidad de desplazamiento funciona como se espera. El texto debería exceder la altura de la caja de diálogo, forzando la aparición de una barra de scroll vertical. De esta manera, podemos tener diálogos extensos y llenos de lore sin romper la composición visual de la escena, manteniendo la caja de diálogo compacta y elegante. ¿Funciona como esperabas?',
        options: [
            { text: 'Sí, el scroll funciona.', next: 'start' },
        ]
    },
    accept: {
        text: 'Excelente. Implementaré esta estética en todos los diálogos futuros del Codeverso. La narrativa será mucho más inmersiva.',
        options: [],
        isEnd: true,
    },
    ask: {
        text: 'Por supuesto. La Forja está a tu disposición. ¿Qué cambios tienes en mente para perfeccionar esta escena?',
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

    return (
        <div className="w-screen h-screen p-4 flex flex-col justify-end">
             <Image 
                src="https://picsum.photos/seed/dialoguescene/1920/1080"
                alt="Game background scene"
                fill
                className="object-cover z-0"
                data-ai-hint="fantasy castle throne room"
            />
            
            <div className="relative z-10 w-full max-w-6xl mx-auto">
                <div className="absolute bottom-full left-8 mb-[-20px] z-20">
                    <div className="relative size-48 border-4 border-primary rounded-md overflow-hidden bg-black shadow-lg">
                         <Image 
                            src={npc.avatarUrl} 
                            alt={npc.name} 
                            fill
                            className="object-cover" 
                            data-ai-hint={npc.imageHint} 
                        />
                    </div>
                </div>

                <Card className="bg-black/40 backdrop-blur-md border-white/10 overflow-hidden relative">
                    <CardHeader className="pl-[240px] pt-4 pb-2">
                         <CardTitle className="text-2xl font-bold text-glow-primary">{npc.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-[240px] pr-6 pb-6 pt-0 flex gap-8 items-end">
                        <ScrollArea className="h-24 w-full pr-4">
                           <p className="text-lg">{node.text}</p>
                        </ScrollArea>
                        
                        <div className="flex flex-col gap-2 w-full max-w-xs">
                             {(node as any).isEnd ? (
                                <Link href="/" passHref>
                                    <Button className="w-full">
                                        <ArrowLeft className="mr-2" />
                                        Volver al Hub
                                    </Button>
                                </Link>
                            ) : (
                                node.options.map((option, index) => (
                                    <Button key={index} variant="outline" onClick={() => handleOptionClick(option.next as ConversationNodeKey)}>
                                        {option.text}
                                    </Button>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
             <div className="absolute top-4 right-4 z-20">
                <Alert className="max-w-md border-accent/50 bg-accent/10">
                    <Bot className="h-4 w-4" />
                    <AlertTitle>Forja de Diálogos</AlertTitle>
                    <AlertDescription>
                        Este es un entorno de prueba para refinar el sistema de diálogos.
                    </AlertDescription>
                </Alert>
            </div>
        </div>
    );
}
