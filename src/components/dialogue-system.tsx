
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

// Datos simulados
const npc = {
    name: 'Princesa Elara',
    avatar: 'https://picsum.photos/seed/elara/150/150',
};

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
        text: 'Sabía que podíamos contar contigo. Tu entrenamiento comienza ahora. Prepárate.',
        options: [],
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

type ConversationNode = keyof typeof conversation;

export function DialogueSystem() {
    const [currentNode, setCurrentNode] = useState<ConversationNode>('start');
    const { toast } = useToast();

    const handleOptionClick = (nextNode: ConversationNode) => {
        setCurrentNode(nextNode);
        toast({
            title: 'Decisión Tomada',
            description: `Has elegido un camino. La historia reaccionará. (Opción -> ${nextNode})`,
        });
    };

    const node = conversation[currentNode];

    return (
        <Card className="w-full max-w-4xl bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader className="flex flex-row items-center gap-4">
                <Image src={npc.avatar} alt={npc.name} width={80} height={80} className="rounded-full border-2 border-primary" />
                <div>
                    <CardTitle className="text-2xl text-glow-primary">{npc.name}</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-lg min-h-[100px]">{node.text}</p>
            </CardContent>
            <CardFooter className="flex flex-col items-stretch gap-2">
                {node.options.map((option, index) => (
                    <Button key={index} variant="outline" onClick={() => handleOptionClick(option.next as ConversationNode)}>
                        {option.text}
                    </Button>
                ))}
            </CardFooter>
        </Card>
    );
}
