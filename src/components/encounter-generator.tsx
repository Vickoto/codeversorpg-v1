'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BrainCircuit, Loader2, ArrowRight } from 'lucide-react';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { generateEncounter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

const formSchema = z.object({
  difficulty: z.string().min(1, 'Difficulty is required.'),
  currentLevel: z.coerce.number().min(1, 'Level must be at least 1.').max(100),
  areaType: z.string().min(1, 'Area is required.'),
});

type EncounterGeneratorProps = {
  onEncounterGenerated: (encounter: GenerateChallangeMoodOutput) => void;
};

export function EncounterGenerator({ onEncounterGenerated }: EncounterGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      difficulty: 'easy',
      currentLevel: 1,
      areaType: 'forest',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true);
    const result = await generateEncounter(values);
    if (result.success && result.data) {
      onEncounterGenerated(result.data);
      toast({
        title: "Encounter Generated!",
        description: `A ${result.data.enemyType} appears!`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
    setIsGenerating(false);
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden">
      <CardHeader className="p-0">
        <Image src="https://picsum.photos/seed/battle/600/400" alt="Arena de Batalla" width={600} height={400} className="w-full h-40 object-cover" data-ai-hint="knight wizard" />
      </CardHeader>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold">Arena de Batalla</h3>
        <p className="text-muted-foreground mt-2 mb-4">Enfréntate a desafíos de 'jefes' temáticos para cada lenguaje y gana recompensas épicas.</p>
        <Button onClick={() => onSubmit(form.getValues())} disabled={isGenerating} variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generando...
            </>
          ) : (
            <>
            Entrar al Portal <ArrowRight className="ml-2 size-4" />
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
