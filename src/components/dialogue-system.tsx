
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { ArrowLeft, Swords } from 'lucide-react';
import { PRINCESS_ELARA as npc } from '@/lib/data/npcs/prologue/elara';

const conversation = {
    start: {
        text: '¡Héroe! ¡Has despertado! El Codeverso está al borde del colapso. Necesitamos tu ayuda. ¿Estás listo para aceptar tu destino?',
        options: [
            { text: 'Acepto. Haré lo que sea necesario.', next: 'accept' },
            { text: '¿Qué está pasando exactamente?', next: 'ask' },
            { text: 'No estoy seguro de ser el indicado.', next: 'decline' },
        ],
    },
    accept: {
        text: 'Sabía que podíamos contar contigo. Tu primera prueba te espera en los Campos de Depuración. Prepárate y derrota al Rey Slime de Sintaxis.',
        options: [],
        isEnd: true,
    },
    ask: {
        text: 'El "Gran Desbordamiento de Nulos" está borrando nuestro mundo. Solo tú, el Usuario, puedes reescribir el Código Fuente y salvarnos.',
        options: [
            { text: 'Entendido. Lucharé.', next: 'accept' },
        ],
    },
    decline: {
        text: 'El miedo es una reacción natural, pero la profecía te eligió a ti. El destino del Codeverso está en tus manos, lo quieras o no.',
        options: [
             { text: 'Supongo que no tengo opción. Acepto.', next: 'accept' },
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
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Image src={npc.avatarUrl} alt={npc.name} width={80} height={80} className="rounded-full border-2 border-primary" data-ai-hint={npc.imageHint} />
                    <div>
                        <CardTitle className="text-2xl text-glow-primary">{npc.name}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-lg min-h-[100px]">{node.text}</p>
                </CardContent>
                <CardFooter className="flex flex-col items-stretch gap-2">
                    {node.options.map((option, index) => (
                        <Button key={index} variant="outline" onClick={() => handleOptionClick(option.next as ConversationNodeKey)}>
                            {option.text}
                        </Button>
                    ))}
                     <Button variant="secondary" onClick={handleGoBack} disabled={history.length <= 1 || node.options.length === 0}>
                        <ArrowLeft className="mr-2" />
                        Volver atrás
                    </Button>
                    {(node as any).isEnd && (
                         <Link href="/training" passHref>
                            <Button className="w-full">
                                <Swords className="mr-2" />
                                Ir a los Campos de Depuración
                            </Button>
                        </Link>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
