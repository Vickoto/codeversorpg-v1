
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BrainCircuit, Loader2, ArrowRight } from 'lucide-react';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { generateEncounter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
      // toast({
      //   title: "¡Encuentro Generado!",
      //   description: `¡Aparece un ${result.data.enemyType}!`,
      // });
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
    <Card className="bg-black/30 backdrop-blur-sm border-white/10">
      <CardHeader>
        <CardTitle>Generador de Encuentros</CardTitle>
        <CardDescription>Invoca un enemigo para probar tus habilidades.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={() => onSubmit(form.getValues())} disabled={isGenerating} className="w-full">
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generando...
            </>
          ) : (
            <>
              <BrainCircuit className="mr-2" />
              Generar Encuentro Aleatorio
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
